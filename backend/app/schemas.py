
from pydantic import BaseModel, ConfigDict


class ServerCreate(BaseModel):
    hostname: str
    ip_address: str


class ServerResponse(BaseModel):
    id: int
    hostname: str
    ip_address: str
    cpu_usage: float
    memory_usage: float
    status: str

    model_config = ConfigDict(from_attributes=True)
