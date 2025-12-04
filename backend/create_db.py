import asyncio
import asyncpg

async def create_database():
    try:
        # Connect to default 'postgres' database
        conn = await asyncpg.connect(user='postgres', password='postgres', database='postgres', host='127.0.0.1')
        
        # Check if database exists
        exists = await conn.fetchval("SELECT 1 FROM pg_database WHERE datname = 'CRA_AI_DB'")
        
        if not exists:
            print("Creating database CRA_AI_DB...")
            await conn.execute('CREATE DATABASE "CRA_AI_DB"')
            print("Database created successfully!")
        else:
            print("Database CRA_AI_DB already exists.")
            
        await conn.close()
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    asyncio.run(create_database())
