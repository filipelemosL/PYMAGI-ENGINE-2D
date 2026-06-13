export interface NodeGraph {
  nodes: Node[];
  connections: Connection[];
}

export interface Node {
  id: string;
  type: string;
  category: NodeCategory;
  params?: Record<string, unknown>;
}

export interface Connection {
  from: string;
  to: string;
}

export interface Instruction {
  opcode: string;
  args?: Record<string, unknown>;
}

export type NodeCategory =
  | 'Events'
  | 'Actions'
  | 'Conditions'
  | 'Values'
  | 'Movement'
  | 'Scene'
  | 'Debug';

