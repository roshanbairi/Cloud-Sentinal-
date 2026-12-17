
from sqlalchemy import String, Integer, Numeric, DateTime, func
from sqlalchemy.orm import Mapped, mapped_column

from app.database import Base


class Server(Base):
    __tablename__ = "servers"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        autoincrement=True
    )

    hostname: Mapped[str] = mapped_column(
        String(100),
        nullable=False
    )

    ip_address: Mapped[str] = mapped_column(
        String(45),
        unique=True,
        nullable=False
    )

    cpu_usage: Mapped[float] = mapped_column(
        Numeric(5, 2),
        default=0
    )

    memory_usage: Mapped[float] = mapped_column(
        Numeric(5, 2),
        default=0
    )

    status: Mapped[str] = mapped_column(
        String(20),
        default="Running"
    )

    created_at: Mapped[DateTime] = mapped_column(
        DateTime,
        server_default=func.current_timestamp()
    )
