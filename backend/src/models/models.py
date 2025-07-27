from flask_sqlalchemy import SQLAlchemy
from sqlalchemy import Column, Integer, String, DateTime, Boolean, ForeignKey, Float

db = SQLAlchemy()

class PumpDriver(db.Model):
    __tablename__ = 'tbl_DriversPumps'
    PumpDriverID = Column(Integer, primary_key=True, autoincrement=True)
    supplierID = Column(Integer, nullable=True)
    email = Column(String(150), nullable=True)
    phone = Column(String(150), nullable=True)
    password = Column(String(255), nullable=True)
    name = Column(String(150), nullable=True)
    disabled = Column(Boolean, default=False)

    orders = db.relationship('Orders', backref='driver')

    def __repr__(self):
        return f'<PumpDriver {self.name}>'

class Clients(db.Model):
    __tablename__ = 'tbl_Clients'
    Id = Column(Integer, primary_key=True)
    ClientId = Column(String, unique=True)
    ClientName = Column(String)
    Phone1 = Column(String)
    Email = Column(String)
    Status = Column(Integer)
    CreationDate = Column(DateTime)
    Disabled = Column(Boolean)

    orders = db.relationship('Orders', backref='client')

class Orders(db.Model):
    __tablename__ = 'tbl_Orders'
    Id = Column(Integer, primary_key=True)
    PumpDriverID = Column(Integer, ForeignKey('tbl_DriversPumps.PumpDriverID'))
    ClientId = Column(Integer, ForeignKey('tbl_Clients.Id'))
    ConcreteId = Column(Integer, ForeignKey('tbl_ConcreteItemsToList.Id'))
    SupplyDate = Column(DateTime)
    StatusLead = Column(Integer)

    status_changes = db.relationship('StatusHistory', backref='order')
    gps_coordinates = db.relationship('GPSCoordinates', backref='order')

class StatusHistory(db.Model):
    __tablename__ = 'tbl_DriversPumpsStatusesTrack'
    id = Column(Integer, primary_key=True)
    orderId = Column(Integer, ForeignKey('tbl_Orders.Id'))
    pumpDriverId = Column(Integer, ForeignKey('tbl_DriversPumps.PumpDriverID'))
    changeDate = Column(DateTime)
    status = Column(Integer, ForeignKey('tbls_DriversPumpStatus.id'))
    sourceId = Column(String(100))

class StatusTypes(db.Model):
    __tablename__ = 'tbls_DriversPumpStatus'
    id = Column(Integer, primary_key=True)
    description = Column(String(250))

class GPSCoordinates(db.Model):
    __tablename__ = 'tbl_Tracking'
    id = Column(Integer, primary_key=True)
    orderId = Column(Integer, ForeignKey('tbl_Orders.Id'))
    driverId = Column(Integer, ForeignKey('tbl_DriversPumps.PumpDriverID'))
    lat = Column(Float)
    lng = Column(Float)
    datetime = Column(DateTime)

class tbl_Pumps(db.Model):
    __tablename__ = 'tbl_Pumps'
    id = Column(Integer, primary_key=True)
    description = Column(String)
    orderby = Column(Integer)

class tbl_Concretes(db.Model):
    __tablename__ = 'tbl_Concretes'
    id = Column(Integer, primary_key=True)
    description = Column(String)
    orderby = Column(Integer)

class tbl_Castings(db.Model):
    __tablename__ = 'tbl_Castings'
    id = Column(Integer, primary_key=True)
    description = Column(String)
    orderby = Column(Integer)

class tbl_FinishConcretes(db.Model):
    __tablename__ = 'tbl_FinishConcretes'
    id = Column(Integer, primary_key=True)
    description = Column(String)
    orderby = Column(Integer)
