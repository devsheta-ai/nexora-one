import {conditionMatches} from './production.mjs';
import {branchTargets} from './productivity15.mjs';
export const destinations=['calendar','tasks','mail'];
export function changeBranch(items,operation,index,value){const next=[...items];if(operation==='add'&&next.length<5&&destinations.includes(value))next.push(value);if(Number.isInteger(index)&&index>=0&&index<next.length){if(operation==='remove')next.splice(index,1);if(operation==='replace'&&destinations.includes(value))next[index]=value;if(operation==='up'&&index>0)[next[index-1],next[index]]=[next[index],next[index-1]];if(operation==='down'&&index<next.length-1)[next[index+1],next[index]]=[next[index],next[index+1]];}return next;}
export function previewFlow(rule,sample){if(rule.enabled===false)return {branch:'Disabled',actions:[]};const matched=conditionMatches(rule,sample);return {branch:matched?'True':'False',actions:branchTargets(rule,matched)};}

export function reorderBranch(items,from,to){if(!Number.isInteger(from)||!Number.isInteger(to)||from<0||to<0||from>=items.length||to>=items.length)return [...items];const next=[...items];next.splice(to,0,next.splice(from,1)[0]);return next;}
