import pytest
from datetime import datetime
from src.app import db, create_app

@pytest.fixture
def client():
    app = create_app()
    app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///:memory:'
    with app.app_context():
        db.create_all()
        yield db

def test_client_creation(client):
    new_client = client(
        ClientId='12345',
        ClientName='Test Client',
        Phone1='123-456-7890',
        Email='test@example.com',
        Status=1,
        CreationDate=datetime.now(),
        Disabled=False
    )
    client.session.add(new_client)
    client.session.commit()

    assert new_client.Id is not None
    assert new_client.ClientId == '12345'
    assert new_client.ClientName == 'Test Client'
    assert new_client.Phone1 == '123-456-7890'
    assert new_client.Email == 'test@example.com'
    assert new_client.Status == 1
    assert new_client.Disabled is False

def test_client_unique_constraint(client):
    new_client1 = client(ClientId='unique_id', ClientName='Client One')
    new_client2 = client(ClientId='unique_id', ClientName='Client Two')

    client.session.add(new_client1)
    client.session.commit()

    with pytest.raises(Exception):  # או sqlalchemy.exc.IntegrityError
        client.session.add(new_client2)
        client.session.commit()
