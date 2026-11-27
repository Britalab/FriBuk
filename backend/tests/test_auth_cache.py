# Tokens verificados: se recuerdan unos minutos para no llenar los logs de
# Supabase Auth, y se olvidan al cambiar la cuenta.
import base64
import json
import time
import unittest
from types import SimpleNamespace

import main

USER_ID = "11111111-1111-1111-1111-111111111111"


def fake_jwt(seconds_left: int) -> str:
    payload = json.dumps({"exp": int(time.time()) + seconds_left, "sub": USER_ID})
    encoded = base64.urlsafe_b64encode(payload.encode()).decode().rstrip("=")
    return f"cabecera.{encoded}.firma"


class AuthCacheTests(unittest.TestCase):
    def setUp(self):
        self.original_public = main.supabase_public
        self.original_admin = main.supabase_admin
        self.calls = 0
        self.updates = []

        def get_user(token):
            self.calls += 1
            return SimpleNamespace(user=SimpleNamespace(id=USER_ID))

        main.supabase_public = SimpleNamespace(auth=SimpleNamespace(get_user=get_user))
        main.supabase_admin = SimpleNamespace(auth=SimpleNamespace(admin=SimpleNamespace(
            update_user_by_id=lambda user_id, attributes: self.updates.append(user_id)
        )))
        main.auth_cache.clear()

    def tearDown(self):
        main.supabase_public = self.original_public
        main.supabase_admin = self.original_admin
        main.auth_cache.clear()

    def test_recuerda_el_token_verificado(self):
        token = fake_jwt(3600)
        main.verify_access_token(token)
        main.verify_access_token(token)
        self.assertEqual(self.calls, 1)

    def test_no_recuerda_un_token_vencido_ni_sin_vencimiento(self):
        main.verify_access_token(fake_jwt(-10))
        main.verify_access_token(fake_jwt(-10))
        main.verify_access_token("no-es-un-jwt")
        main.verify_access_token("no-es-un-jwt")
        self.assertEqual(self.calls, 4)

    def test_no_dura_mas_que_el_token(self):
        main.verify_access_token(fake_jwt(30))
        until = next(iter(main.auth_cache.values()))[0]
        self.assertLessEqual(until - time.monotonic(), 31)

    def test_un_token_invalido_no_se_recuerda(self):
        def failing(token):
            self.calls += 1
            raise RuntimeError("token inválido")

        main.supabase_public = SimpleNamespace(auth=SimpleNamespace(get_user=failing))
        token = fake_jwt(3600)
        for _ in range(2):
            with self.assertRaises(RuntimeError):
                main.verify_access_token(token)
        self.assertEqual(self.calls, 2)

    def test_cambiar_la_cuenta_olvida_sus_tokens(self):
        token = fake_jwt(3600)
        main.verify_access_token(token)
        main.update_auth_user(USER_ID, {"ban_duration": "876000h"})
        main.verify_access_token(token)
        self.assertEqual(self.updates, [USER_ID])
        self.assertEqual(self.calls, 2)


if __name__ == "__main__":
    unittest.main()
