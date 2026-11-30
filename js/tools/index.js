import { pollTool, journalTool, coldTool } from './reading.js';
import { majorTool, palaceTool } from './memory.js';
import { microTool } from './micro.js';
import { calendarTool, squareTool, cubeTool } from './calc.js';
import { stebbinsTool } from './cards.js';
import { codesTool, peekTool } from './extra.js';
import { outsTool } from './outs.js';
import { equivoqueTool } from './equivoque.js';

export const tools = [equivoqueTool, pollTool, outsTool, journalTool, majorTool, palaceTool, microTool, coldTool, peekTool, calendarTool, squareTool, cubeTool, stebbinsTool, codesTool];
