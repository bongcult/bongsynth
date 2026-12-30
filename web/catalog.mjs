export const CATALOG="fm1-240";
export const BANKS=[
  [0,24,"MONO BASS"],[24,45,"MONO LEAD"],[45,66,"POLY"],[66,87,"STAB"],
  [87,108,"HIT"],[108,129,"DRUM"],[129,153,"ACID AND SUB"],[153,171,"ELECTRO LEAD"],
  [171,195,"PWM AND KEYS"],[195,216,"DETROIT DUB"],[216,240,"HITS AND FX"],
];
export function resolveBase(index,catalog,name,legacy,factory){
  const valid=Number.isInteger(index)&&index>=0;
  if(catalog===CATALOG&&valid&&index<factory.length)return {preset:index,presetLabel:name&&name!==factory[index]?name:""};
  const label=(name||((valid&&index<legacy.length)?legacy[index]:"")).trim();
  const exact=factory.findIndex(x=>x.toUpperCase()===label.toUpperCase());
  return {preset:exact>=0?exact:0,presetLabel:exact<0?label:""};
}
