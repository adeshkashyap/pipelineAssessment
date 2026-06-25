from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Any, Dict, List

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=['http://localhost:3000', 'http://127.0.0.1:3000', 'http://localhost:8000'],
    allow_credentials=True,
    allow_methods=['POST', 'GET', 'OPTIONS'],
    allow_headers=['*'],
)

class PipelinePayload(BaseModel):
    nodes: List[Dict[str, Any]]
    edges: List[Dict[str, Any]]


def resolve_edge_endpoint(edge: Dict[str, Any], field_names: List[str]) -> Any:
    for field_name in field_names:
        if edge.get(field_name) is not None:
            return edge.get(field_name)
    return None


def is_valid_dag(nodes: List[Dict[str, Any]], edges: List[Dict[str, Any]]) -> bool:
    node_ids = {node.get('id') for node in nodes}
    graph = {node_id: [] for node_id in node_ids}
    indegree = {node_id: 0 for node_id in node_ids}

    for edge in edges:
        source = resolve_edge_endpoint(edge, ['source', 'sourceNode', 'from'])
        target = resolve_edge_endpoint(edge, ['target', 'targetNode', 'to'])
        if source not in node_ids or target not in node_ids:
            continue
        graph[source].append(target)
        indegree[target] += 1

    zero_indegree = [node_id for node_id, degree in indegree.items() if degree == 0]
    visited = 0

    while zero_indegree:
        node_id = zero_indegree.pop()
        visited += 1
        for neighbor in graph[node_id]:
            indegree[neighbor] -= 1
            if indegree[neighbor] == 0:
                zero_indegree.append(neighbor)

    return visited == len(node_ids)


@app.get('/')
def read_root():
    return {'Ping': 'Pong'}


@app.post('/pipelines/parse')
def parse_pipeline(payload: PipelinePayload):
    nodes = payload.nodes or []
    edges = payload.edges or []

    return {
        'num_nodes': len(nodes),
        'num_edges': len(edges),
        'is_dag': is_valid_dag(nodes, edges),
    }
