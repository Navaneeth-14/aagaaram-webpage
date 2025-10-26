import requests

BASE_URL = "http://localhost:5000/api/login"

# Test credentials (must exist in MongoDB as per your app.py test accounts)
test_users = [
    {"userType": "driver", "email": "DRV001", "password": "driver123"},
    {"userType": "volunteer", "email": "VOL001", "password": "volunteer123"},
    {"userType": "admin", "email": "ADM001", "password": "admin123"},
    {"userType": "user", "email": "foodpal@example.com", "password": "user123"},  # replace with your actual user creds
]

for user in test_users:
    print(f"Testing login for {user['userType']}: {user['email']}")
    response = requests.post(BASE_URL, json=user)
    print("Status Code:", response.status_code)
    print("Response:", response.json())
    print("----")