from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime, JSON
from sqlalchemy.orm import declarative_base, relationship
from datetime import datetime

Base = declarative_base()

class Region(Base):
    __tablename__ = "regions"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True)
    country = Column(String)
    meta_data = Column(JSON)  # Stores regional data (climate, economy, etc)

    sales = relationship("Sale", back_populates="region")

class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    category = Column(String)
    base_price = Column(Float)

    sales = relationship("Sale", back_populates="product")

class Sale(Base):
    __tablename__ = "sales"

    id = Column(Integer, primary_key=True, index=True)
    product_id = Column(Integer, ForeignKey("products.id"))
    region_id = Column(Integer, ForeignKey("regions.id"))
    quantity = Column(Integer)
    amount = Column(Float)
    timestamp = Column(DateTime, default=datetime.utcnow)

    product = relationship("Product", back_populates="sales")
    region = relationship("Region", back_populates="sales")

class Scenario(Base):
    """
    Stores simulation scenarios.
    """
    __tablename__ = "scenarios"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    description = Column(String)
    parameters = Column(JSON)  # Input parameters for the simulation
    results = Column(JSON)     # Results of the simulation
    created_at = Column(DateTime, default=datetime.utcnow)
