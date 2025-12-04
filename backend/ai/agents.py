from langchain.agents import AgentExecutor, create_openai_tools_agent
from langchain_core.tools import tool
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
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
        self.llm = get_llm()
        self.tools = [search_knowledge_base]
        
        prompt = ChatPromptTemplate.from_messages([
            ("system", AGENT_SYSTEM_PROMPT),
            ("user", "{input}"),
            MessagesPlaceholder(variable_name="agent_scratchpad"),
        ])
        
        self.agent = create_openai_tools_agent(self.llm, self.tools, prompt)
        self.agent_executor = AgentExecutor(agent=self.agent, tools=self.tools, verbose=True)

    async def run_agent(self, user_input: str):
        result = await self.agent_executor.ainvoke({"input": user_input})
        return result["output"]

agent_service = AgentService()
