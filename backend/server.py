from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from typing import Optional
import os
from datetime import datetime
import uuid
import json
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title="Zentech Backend API", description="Backend for Zentech website", version="1.0.0")

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific domains
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models
class ContactForm(BaseModel):
    name: str
    email: EmailStr
    subject: str
    message: str

class ContactResponse(BaseModel):
    success: bool
    message: str
    contact_id: Optional[str] = None

# In-memory storage for demo purposes (in production, use a real database)
contacts_storage = []

@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "Zentech Backend API",
        "version": "1.0.0",
        "status": "running",
        "timestamp": datetime.now().isoformat()
    }

@app.get("/api/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "timestamp": datetime.now().isoformat(),
        "service": "zentech-backend"
    }

@app.post("/api/contact", response_model=ContactResponse)
async def submit_contact_form(contact: ContactForm):
    """Submit contact form"""
    try:
        # Generate unique ID for this contact
        contact_id = str(uuid.uuid4())
        
        # Create contact record
        contact_record = {
            "id": contact_id,
            "name": contact.name,
            "email": contact.email,
            "subject": contact.subject,
            "message": contact.message,
            "timestamp": datetime.now().isoformat(),
            "status": "new"
        }
        
        # Store contact (in production, save to database)
        contacts_storage.append(contact_record)
        
        # Log the contact submission
        logger.info(f"New contact form submission: {contact.name} ({contact.email}) - {contact.subject}")
        
        # In a real application, you would:
        # 1. Save to database
        # 2. Send email notification
        # 3. Add to CRM system
        # 4. Trigger automated responses
        
        return ContactResponse(
            success=True,
            message="Mensagem enviada com sucesso! Entraremos em contato em breve.",
            contact_id=contact_id
        )
        
    except Exception as e:
        logger.error(f"Error processing contact form: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail="Erro interno do servidor. Tente novamente mais tarde."
        )

@app.get("/api/contacts")
async def get_contacts():
    """Get all contacts (for admin purposes)"""
    try:
        return {
            "contacts": contacts_storage,
            "total": len(contacts_storage),
            "timestamp": datetime.now().isoformat()
        }
    except Exception as e:
        logger.error(f"Error retrieving contacts: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail="Erro ao recuperar contatos"
        )

@app.get("/api/stats")
async def get_stats():
    """Get basic statistics"""
    try:
        total_contacts = len(contacts_storage)
        
        # Calculate contacts by status
        status_counts = {}
        for contact in contacts_storage:
            status = contact.get("status", "unknown")
            status_counts[status] = status_counts.get(status, 0) + 1
        
        return {
            "total_contacts": total_contacts,
            "status_breakdown": status_counts,
            "timestamp": datetime.now().isoformat()
        }
    except Exception as e:
        logger.error(f"Error generating stats: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail="Erro ao gerar estatísticas"
        )

@app.get("/api/portfolio")
async def get_portfolio():
    """Get portfolio items"""
    portfolio_items = [
        {
            "id": "1",
            "title": "Sistema de Agendamento",
            "description": "Clínica Médica Digital",
            "long_description": "Sistema completo de agendamento online com gestão de pacientes e integração WhatsApp.",
            "technologies": ["Java", "Spring Boot", "MySQL"],
            "category": "Sistema Web",
            "image_url": "/images/portfolio/agendamento.jpg",
            "project_url": "#",
            "github_url": "#",
            "featured": True
        },
        {
            "id": "2",
            "title": "E-commerce Responsivo",
            "description": "Loja Virtual Moderna",
            "long_description": "Loja online completa com carrinho, pagamento e gestão de produtos.",
            "technologies": ["PHP", "JavaScript", "HTML/CSS"],
            "category": "E-commerce",
            "image_url": "/images/portfolio/ecommerce.jpg",
            "project_url": "#",
            "github_url": "#",
            "featured": True
        },
        {
            "id": "3",
            "title": "Dashboard Gerencial",
            "description": "Controle Empresarial",
            "long_description": "Sistema de gestão com relatórios, gráficos e métricas em tempo real.",
            "technologies": ["Java", "Spring", "Chart.js"],
            "category": "Dashboard",
            "image_url": "/images/portfolio/dashboard.jpg",
            "project_url": "#",
            "github_url": "#",
            "featured": False
        }
    ]
    
    return {
        "portfolio": portfolio_items,
        "total": len(portfolio_items),
        "timestamp": datetime.now().isoformat()
    }

@app.get("/api/services")
async def get_services():
    """Get available services and plans"""
    services = {
        "plans": [
            {
                "id": "basic",
                "name": "Plano Básico",
                "description": "Site Institucional Profissional",
                "monthly_price": 299,
                "one_time_price": 2999,
                "features": [
                    "Design responsivo profissional",
                    "Até 5 páginas",
                    "Formulário de contato",
                    "Integração WhatsApp",
                    "SEO básico",
                    "Hospedagem incluída"
                ],
                "popular": False
            },
            {
                "id": "intermediate",
                "name": "Plano Intermediário",
                "description": "Site + Sistema de Gestão",
                "monthly_price": 499,
                "one_time_price": 4999,
                "features": [
                    "Tudo do Plano Básico",
                    "Sistema de agendamento",
                    "Catálogo de produtos",
                    "Área do cliente",
                    "Relatórios básicos",
                    "Backup automático"
                ],
                "popular": True
            },
            {
                "id": "premium",
                "name": "Plano Premium",
                "description": "Sistema Completo Personalizado",
                "monthly_price": None,
                "one_time_price": None,
                "custom_pricing": True,
                "features": [
                    "Desenvolvimento 100% customizado",
                    "Integração com APIs externas",
                    "Sistema de pagamento",
                    "App mobile (opcional)",
                    "Suporte prioritário",
                    "Manutenção incluída"
                ],
                "popular": False
            }
        ],
        "additional_services": [
            "Manutenção e suporte técnico",
            "Otimização SEO avançada",
            "Integração com redes sociais",
            "Analytics e relatórios detalhados",
            "Backup e segurança",
            "Treinamento para equipe"
        ]
    }
    
    return {
        "services": services,
        "timestamp": datetime.now().isoformat()
    }

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8001))
    uvicorn.run(app, host="0.0.0.0", port=port)