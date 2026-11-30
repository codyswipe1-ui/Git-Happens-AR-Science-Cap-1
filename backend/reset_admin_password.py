
from getpass import getpass

from database import SessionLocal
from models.user import User
from auth.security import hash_password


def reset_admin_password():
    db = SessionLocal()

    try:
        admins = db.query(User).filter_by(role="admin").all()

        if not admins:
            print("No administrator accounts found.")
            return

        print("\nExisting administrator accounts:")

        for admin in admins:
            print(f"Username: {admin.username}")

        username = input("\nEnter admin username: ").strip()

        admin = db.query(User).filter_by(
            username=username,
            role="admin"
        ).first()

        if admin is None:
            print("Administrator not found.")
            return

        password = getpass("Enter new password: ")
        confirm = getpass("Confirm new password: ")

        if password != confirm:
            print("Passwords do not match.")
            return

        if len(password) < 12:
            print("Password must be at least 12 characters.")
            return

        admin.hashed_password = hash_password(password)
        db.commit()

        print("Administrator password reset successfully!")

    except Exception:
        db.rollback()
        raise

    finally:
        db.close()


if __name__ == "__main__":
    reset_admin_password()
