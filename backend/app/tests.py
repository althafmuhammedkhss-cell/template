from django.contrib.auth.models import User
from django.test import TestCase
from rest_framework.test import APIClient


class AuthTests(TestCase):
    def setUp(self):
        self.username = 'testuser'
        self.password = 'secret12345'
        self.user = User.objects.create_user(username=self.username, password=self.password)
        self.client = APIClient()

    def test_login(self):
        res = self.client.post('/api/auth/login/', {'username': self.username, 'password': self.password}, format='json')
        self.assertEqual(res.status_code, 200)
        self.assertIn('access', res.data)
        self.assertIn('refresh', res.data)

    def test_profile_requires_auth(self):
        res = self.client.get('/api/auth/profile/')
        self.assertEqual(res.status_code, 401)

    def test_profile_after_login(self):
        res = self.client.post('/api/auth/login/', {'username': self.username, 'password': self.password}, format='json')
        token = res.data['access']
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {token}')
        res = self.client.get('/api/auth/profile/')
        self.assertEqual(res.status_code, 200)
        self.assertEqual(res.data['username'], self.username)
