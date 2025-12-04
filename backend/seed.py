"""
Seed script to populate the database with initial data for all features.
"""
import asyncio
from datetime import datetime, timedelta
from database import AsyncSessionLocal, engine, Base
import models
import uuid

async def seed_database():
    print("Dropping all tables...")
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.drop_all)
    
    print("Creating all tables...")
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    
    async with AsyncSessionLocal() as session:
        print("Seeding database...")
        
        # 1. SITES
        sites = []
        for i in range(5):
            site = models.Site(
                id=str(uuid.uuid4()),
                site_name=f"Clinical Site {i+1} - Test Hospital",
                address=f"123 Medical Blvd, Suite {100+i}",
                city=f"City {i+1}",
                state="State",
                country="USA",
                status="active" if i < 4 else "pending",
                enrollment_target=50,
                current_enrollment=10 + i*5
            )
            sites.append(site)
            session.add(site)
        await session.commit()
        print(f"  Created {len(sites)} sites")
        
        # 2. SITE VISITS
        visits = []
        for i, site in enumerate(sites[:3]):
            # Past visit
            visits.append(models.SiteVisit(
                id=str(uuid.uuid4()),
                site_id=site.id,
                visit_type="monitoring",
                scheduled_date=datetime.now() - timedelta(days=30),
                status="completed",
                notes="Monitoring visit completed successfully"
            ))
            # Upcoming visit
            visits.append(models.SiteVisit(
                id=str(uuid.uuid4()),
                site_id=site.id,
                visit_type="monitoring",
                scheduled_date=datetime.now() + timedelta(days=10 + i*5),
                status="scheduled",
                notes=None
            ))
        await session.commit()
        print(f"  Created {len(visits)} visits")
        
        # 3. ACTION ITEMS
        items = []
        for site in sites[:3]:
            items.append(models.ActionItem(
                id=str(uuid.uuid4()),
                site_id=site.id,
                title="Update training logs",
                description=f"Update training documentation for {site.site_name}",
                priority="medium",
                due_date=datetime.now() + timedelta(days=14),
                status="open"
            ))
        await session.commit()
        print(f"  Created {len(items)} action items")
        
        # 4. DATA VERIFICATIONS
        verifs = []
        for site in sites[:3]:
            for i in range(3):
                verifs.append(models.DataVerification(
                    id=str(uuid.uuid4()),
                    site_id=site.id,
                    verification_date=datetime.now() - timedelta(days=i*2),
                    status=["verified", "pending", "verified"][i],
                    notes=f"Data verification {i+1}"
                ))
        await session.commit()
        print(f"  Created {len(verifs)} verifications")
        
        # 5. QUERIES
        queries = []
        for site in sites[:3]:
            queries.append(models.Query(
                id=str(uuid.uuid4()),
                site_id=site.id,
                subject="Missing Lab Date",
                description=f"Missing lab result date for patient at {site.site_name}",
                status="open",
                priority="medium"
            ))
        await session.commit()
        print(f"  Created {len(queries)} queries")
        
        # 6. ALERTS
        alerts = []
        for site in sites[:3]:
            alerts.append(models.Alert(
                id=str(uuid.uuid4()),
                site_id=site.id,
                alert_type="compliance",
                title="Enrollment Milestone",
                description=f"{site.site_name} reached 70% enrollment target",
                severity="info",
                status="active",
                detected_at=datetime.now() - timedelta(days=1)
            ))
        await session.commit()
        print(f"  Created {len(alerts)} alerts")
        
        # 7. DOCUMENTS
        docs = []
        for site in sites[:3]:
            docs.append(models.Document(
                id=str(uuid.uuid4()),
                site_id=site.id,
                document_name="Informed Consent Form v2.0",
                document_type="ICF",
                file_url="/documents/icf.pdf",
                upload_date=datetime.now() - timedelta(days=30),
                status="current"
            ))
        await session.commit()
        print(f"  Created {len(docs)} documents")
        
        # 8. PROTOCOL DEVIATIONS
        devs = []
        for site in sites[:3]:
            devs.append(models.ProtocolDeviation(
                id=str(uuid.uuid4()),
                site_id=site.id,
                deviation_type="visit_window",
                description=f"Visit window deviation at {site.site_name}",
                detected_date=datetime.now() - timedelta(days=10),
                status="resolved",
                severity="minor"
            ))
        await session.commit()
        print(f"  Created {len(devs)} deviations")
        
        # 9. COMMUNICATIONS
        comms = []
        for i in range(5):
            comms.append(models.Communication(
                id=str(uuid.uuid4()),
                subject=f"Important Update {i+1}",
                message=f"This is communication message {i+1}. Please review.",
                message_type="general",
                is_read=i < 2
            ))
        await session.commit()
        print(f"  Created {len(comms)} communications")
        
        print("\n=== Database Reset and Seeding Complete ===")
        print("Refresh your browser to see the data!")

if __name__ == "__main__":
    asyncio.run(seed_database())
