from langchain.agents import create_agent
from langchain_core.tools import tool
from .llm import get_llm
from .prompts import AGENT_SYSTEM_PROMPT
from .rag import rag_service

# Define Tools
@tool
def search_knowledge_base(query: str) -> str:
    """Searches the clinical trial knowledge base (RAG) for information about sites, visits, etc."""
    docs = rag_service.retrieve(query)
    return "\n\n".join([d.page_content for d in docs])

# You can add more tools here, e.g., create_visit, get_site_details, etc.
# For now, we'll start with RAG and basic chat.

class AgentService:
    def __init__(self):
        llm = get_llm()
        tools = [search_knowledge_base]
        
        self.agent = create_agent(
            llm,
            tools,
            system_prompt=AGENT_SYSTEM_PROMPT,
        )

    async def run_agent(self, user_input: str):
        result = await self.agent.ainvoke({"messages": [("user", user_input)]})
        return result["output"]

agent_service = AgentService()
