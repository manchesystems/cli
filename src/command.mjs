export function runCommand(args,readJson,analysis){
 const [cmd,...rest]=args;const parse=(path)=>{if(!path)throw new TypeError('Missing JSON file');return readJson(path)};
 switch(cmd){case 'inspect': {if(rest.length!==1)throw Error('Usage: inspect <snapshot.json>');return analysis.normalizeSnapshot(parse(rest[0]))}
 case 'impact':{if(rest.length<2||rest.length>3)throw Error('Usage: impact <snapshot.json> <address> [depth]');return analysis.reverseImpact(parse(rest[0]),rest[1],{maxDepth:rest[2]===undefined?3:Number(rest[2])})}
 case 'diff':{if(rest.length!==2)throw Error('Usage: diff <before.json> <after.json>');return analysis.diffSnapshots(parse(rest[0]),parse(rest[1]))}
 default:throw Error('Commands: inspect, impact, diff');}
}
