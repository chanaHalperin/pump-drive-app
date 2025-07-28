import pytest
from httpx import AsyncClient
from src.auth_server import app

@pytest.mark.asyncio
async def test_wrong_password_rejected():
    async with AsyncClient(app=app, base_url="http://test") as ac:
        res = await ac.post("/login", json={"username": "yossi", "password": "wrong"})
    assert res.status_code == 401

@pytest.mark.asyncio
async def test_successful_login_returns_token():
    async with AsyncClient(app=app, base_url="http://test") as ac:
        res = await ac.post("/login", json={"username": "yossi", "password": "1234"})
    assert res.status_code == 200
    assert "access_token" in res.json()

@pytest.mark.asyncio
async def test_protected_requires_token():
    async with AsyncClient(app=app, base_url="http://test") as ac:
        res = await ac.get("/protected/driver")
    assert res.status_code == 401

@pytest.mark.asyncio
async def test_valid_token_access_allowed():
    async with AsyncClient(app=app, base_url="http://test") as ac:
        login = await ac.post("/login", json={"username": "yossi", "password": "1234"})
        token = login.json()["access_token"]
        headers = {"Authorization": f"Bearer {token}"}
        res = await ac.get("/protected/driver", headers=headers)
    assert res.status_code == 200

@pytest.mark.asyncio
async def test_logout_invalidates_token():
    async with AsyncClient(app=app, base_url="http://test") as ac:
        login = await ac.post("/login", json={"username": "yossi", "password": "1234"})
        token = login.json()["access_token"]
        headers = {"Authorization": f"Bearer {token}"}

        logout = await ac.post("/logout", headers=headers)
        assert logout.status_code == 200

        # attempt to reuse the same token
        res = await ac.get("/protected/driver", headers=headers)
    assert res.status_code == 401

@pytest.mark.asyncio
async def test_dispatcher_access_driver_forbidden():
    async with AsyncClient(app=app, base_url="http://test") as ac:
        login = await ac.post("/login", json={"username": "danny", "password": "4567"})
        token = login.json()["access_token"]
        headers = {"Authorization": f"Bearer {token}"}
        res = await ac.get("/protected/driver", headers=headers)
    assert res.status_code == 403

@pytest.mark.asyncio
async def test_dispatcher_access_dispatcher_allowed():
    async with AsyncClient(app=app, base_url="http://test") as ac:
        login = await ac.post("/login", json={"username": "danny", "password": "4567"})
        token = login.json()["access_token"]
        headers = {"Authorization": f"Bearer {token}"}
        res = await ac.get("/protected/dispatcher", headers=headers)
    assert res.status_code == 200
