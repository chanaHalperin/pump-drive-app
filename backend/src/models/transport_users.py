import bcrypt

TRANSPORT_USERS = {
    "driver001": {
        "id": "driver001",
        "name": "יוסי כהן",
        "username": "driver001",
        "password": bcrypt.hashpw("yossi2024".encode('utf-8'), bcrypt.gensalt()),
        "role": "driver",
        "license_number": "DRV-2024-001",
        "truck_id": "TRK-101",
        "is_active": True
    },
    "dispatcher": {
        "id": "dispatcher001", 
        "name": "שרה לוי",
        "username": "dispatcher",
        "password": bcrypt.hashpw("sarah2024".encode('utf-8'), bcrypt.gensalt()),
        "role": "dispatcher",
        "department": "logistics",
        "is_active": True
    },
    "manager": {
        "id": "manager001",
        "name": "דוד אברהם", 
        "username": "manager",
        "password": bcrypt.hashpw("david2024".encode('utf-8'), bcrypt.gensalt()),
        "role": "manager",
        "department": "operations",
        "permissions": ["view_all", "approve_routes", "manage_drivers"],
        "is_active": True
    }
}