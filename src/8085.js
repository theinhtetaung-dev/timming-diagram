export const REFERENCES={ga:{title:'R. S. Gaonkar 8085 course material',pages:'98–113',status:'verified'},rh:{title:'Rohini College EE8551 Timing Diagram',pages:'1–5',status:'verified'}};

export const CYCLE_DEFS={
  OF:{name:'Opcode Fetch',t:4,io:0,s1:1,s0:1,kind:'read',purpose:'Fetch and decode the instruction opcode from memory.'},
  MR:{name:'Memory Read',t:3,io:0,s1:1,s0:0,kind:'read',purpose:'Read one operand or data byte from memory.'},
  MW:{name:'Memory Write',t:3,io:0,s1:0,s0:1,kind:'write',purpose:'Write one data byte to memory.'},
  IR:{name:'I/O Read',t:3,io:1,s1:1,s0:0,kind:'read',purpose:'Read one data byte from an I/O port.'},
  IW:{name:'I/O Write',t:3,io:1,s1:0,s0:1,kind:'write',purpose:'Write one data byte to an I/O port.'},
  BI:{name:'Bus Idle / Internal',t:3,io:null,s1:0,s0:0,kind:'idle',purpose:'Internal processor activity; no external data transfer is asserted.'}
};

const R=['B','C','D','E','H','L','M','A'],RP=['B','D','H','SP'],COND=['NZ','Z','NC','C','PO','PE','P','M'];
const rows=[];
const add=(mnemonic,forms,category,description,flags='—')=>rows.push({mnemonic,forms:Array.isArray(forms)?forms:[forms],category,description,flags});
add('MOV','r,r','Data transfer','Copy source register or memory byte to destination.');add('MVI','r,d8','Data transfer','Load an 8-bit immediate value.');add('LXI','rp,d16','Data transfer','Load a register pair with 16-bit immediate data.');
['LDA','STA','LHLD','SHLD'].forEach((m,i)=>add(m,'addr','Data transfer',['Load A directly from memory.','Store A directly to memory.','Load H and L directly from two memory bytes.','Store L and H directly to two memory bytes.'][i]));
add('LDAX','B|D','Data transfer','Load A through register-pair address.');add('STAX','B|D','Data transfer','Store A through register-pair address.');add('XCHG','none','Data transfer','Exchange DE and HL.');
['ADD','ADC','SUB','SBB','ANA','XRA','ORA','CMP'].forEach((m,i)=>add(m,'r',i<4?'Arithmetic':'Logical',`${['Add','Add with carry','Subtract','Subtract with borrow','AND','Exclusive-OR','OR','Compare'][i]} register or memory operand with A.`,i===4||i===5||i===6?'Z,S,P,CY,AC':'Z,S,P,CY,AC'));
['ADI','ACI','SUI','SBI','ANI','XRI','ORI','CPI'].forEach((m,i)=>add(m,'d8',i<4?'Arithmetic':'Logical',`${['Add','Add with carry','Subtract','Subtract with borrow','AND','Exclusive-OR','OR','Compare'][i]} immediate byte with A.`,'Z,S,P,CY,AC'));
add('INR','r','Arithmetic','Increment register or memory byte.','Z,S,P,AC');add('DCR','r','Arithmetic','Decrement register or memory byte.','Z,S,P,AC');add('INX','rp','Arithmetic','Increment register pair.');add('DCX','rp','Arithmetic','Decrement register pair.');add('DAD','rp','Arithmetic','Add register pair to HL.','CY');add('DAA','none','Arithmetic','Decimal-adjust accumulator.','Z,S,P,CY,AC');
['RLC','RRC','RAL','RAR','CMA','CMC','STC'].forEach(m=>add(m,'none','Logical',`${m} accumulator/carry operation.`,m==='CMA'?'—':'CY'));
add('JMP','addr','Branching','Jump unconditionally.');COND.forEach(c=>add('J'+c,'addr','Branching',`Jump when ${c} condition is true.`));add('PCHL','none','Branching','Load PC from HL.');
add('CALL','addr','Branching','Call subroutine and push return address.');COND.forEach(c=>add('C'+c,'addr','Branching',`Call subroutine when ${c} condition is true.`));add('RET','none','Branching','Return from subroutine.');COND.forEach(c=>add('R'+c,'none','Branching',`Return when ${c} condition is true.`));for(let i=0;i<8;i++)add('RST'+i,'none','Branching',`Restart at vector ${i*8}.`);
add('PUSH','B|D|H|PSW','Stack','Push register pair onto stack.');add('POP','B|D|H|PSW','Stack','Pop two bytes from stack.');add('XTHL','none','Stack','Exchange HL with top of stack.');add('SPHL','none','Stack','Copy HL to stack pointer.');
add('IN','d8','I/O','Read from 8-bit I/O port.');add('OUT','d8','I/O','Write to 8-bit I/O port.');
['NOP','HLT','DI','EI','SIM','RIM'].forEach(m=>add(m,'none','Machine control',({NOP:'No operation.',HLT:'Halt processor until interrupt or reset.',DI:'Disable maskable interrupts.',EI:'Enable maskable interrupts after the following instruction.',SIM:'Set interrupt mask and serial output.',RIM:'Read interrupt mask and serial input.'})[m]));
export const INSTRUCTIONS=rows;

const hex=(s,bits)=>{const m=String(s).trim().toUpperCase().match(/^(?:0X)?([0-9A-F]+)H?$/);if(!m)throw Error(`“${s}” is not a hexadecimal value.`);const n=parseInt(m[1],16);if(n>2**bits-1)throw Error(`“${s}” does not fit in ${bits} bits.`);return n};
const fmt=(n,w)=>n.toString(16).toUpperCase().padStart(w,'0')+'H';
export function parseInstruction(line){
 const clean=line.replace(/;.*/,'').trim().toUpperCase();if(!clean)throw Error('Enter an instruction.');const [mn,...tail]=clean.split(/\s+/);const operands=tail.join('').split(',').filter(Boolean);let def=rows.find(x=>x.mnemonic===mn);if(!def)throw Error(`Unknown 8085 mnemonic “${mn}”.`);
 const need=def.forms[0], one=operands[0], two=operands[1];
 if(need==='none'&&operands.length)throw Error(`${mn} takes no operands.`);if(need!=='none'&&!operands.length)throw Error(`${mn} requires an operand.`);
 const isR=x=>R.includes(x),isRP=x=>RP.includes(x);
 if(need==='r,r'&&(!(isR(one)&&isR(two))||operands.length!==2||one==='M'&&two==='M'))throw Error('MOV requires two different valid registers; MOV M,M is HLT, not MOV.');
 if(need==='r,d8'&&(!(isR(one))||operands.length!==2))throw Error(`${mn} requires a register and an 8-bit value.`);
 if(need==='rp,d16'&&(!(isRP(one))||operands.length!==2))throw Error('LXI requires B, D, H or SP and a 16-bit value.');
 if(need==='r'&&!isR(one))throw Error(`${mn} requires B, C, D, E, H, L, M or A.`);if(need==='rp'&&!isRP(one))throw Error(`${mn} requires B, D, H or SP.`);
 if(need.includes('|')&&!need.split('|').includes(one))throw Error(`${mn} requires one of: ${need.split('|').join(', ')}.`);
 if(need==='addr')hex(one,16);if(need==='d8')hex(one,8);if(need==='r,d8')hex(two,8);if(need==='rp,d16')hex(two,16);
 return {mnemonic:mn,operands,def,text:mn+(operands.length?' '+operands.join(', '):'')};
}

function opcodeOf(p){const m=p.mnemonic,o=p.operands,r=x=>R.indexOf(x),rp=x=>RP.indexOf(x),cc=x=>COND.indexOf(x);
 if(m==='MOV')return 0x40+r(o[0])*8+r(o[1]);if(m==='MVI')return 0x06+r(o[0])*8;if(m==='LXI')return 0x01+rp(o[0])*0x10;
 const fixed={LDA:0x3A,STA:0x32,LHLD:0x2A,SHLD:0x22,LDAX:0x0A,STAX:0x02,XCHG:0xEB,ADI:0xC6,ACI:0xCE,SUI:0xD6,SBI:0xDE,ANI:0xE6,XRI:0xEE,ORI:0xF6,CPI:0xFE,DAA:0x27,RLC:0x07,RRC:0x0F,RAL:0x17,RAR:0x1F,CMA:0x2F,CMC:0x3F,STC:0x37,JMP:0xC3,PCHL:0xE9,CALL:0xCD,RET:0xC9,XTHL:0xE3,SPHL:0xF9,IN:0xDB,OUT:0xD3,NOP:0x00,HLT:0x76,DI:0xF3,EI:0xFB,SIM:0x30,RIM:0x20};if(m in fixed)return fixed[m]+((m==='LDAX'||m==='STAX')&&o[0]==='D'?0x10:0);
 const base={ADD:0x80,ADC:0x88,SUB:0x90,SBB:0x98,ANA:0xA0,XRA:0xA8,ORA:0xB0,CMP:0xB8};if(m in base)return base[m]+r(o[0]);if(m==='INR'||m==='DCR')return (m==='INR'?0x04:0x05)+r(o[0])*8;if(['INX','DCX','DAD'].includes(m))return ({INX:0x03,DCX:0x0B,DAD:0x09})[m]+rp(o[0])*0x10;
 if(m[0]==='J'&&COND.includes(m.slice(1)))return 0xC2+cc(m.slice(1))*8;if(m[0]==='C'&&COND.includes(m.slice(1)))return 0xC4+cc(m.slice(1))*8;if(m[0]==='R'&&COND.includes(m.slice(1)))return 0xC0+cc(m.slice(1))*8;if(/^RST[0-7]$/.test(m))return 0xC7+Number(m[3])*8;if(m==='PUSH'||m==='POP'){const i=['B','D','H','PSW'].indexOf(o[0]);return (m==='PUSH'?0xC5:0xC1)+i*0x10}return null}

function planFor(p,taken=true){const m=p.mnemonic,o=p.operands,mem=o.includes('M');
 if(m==='MOV')return mem?['OF',o[0]==='M'?'MW':'MR']:['OF'];if(m==='MVI')return ['OF','MR',...(o[0]==='M'?['MW']:[])];if(m==='LXI')return ['OF','MR','MR'];
 if(['LDA','LDAX'].includes(m))return m==='LDA'?['OF','MR','MR','MR']:['OF','MR'];if(['STA','STAX'].includes(m))return m==='STA'?['OF','MR','MR','MW']:['OF','MW'];if(['LHLD'].includes(m))return ['OF','MR','MR','MR','MR'];if(['SHLD'].includes(m))return ['OF','MR','MR','MW','MW'];
 if(['ADD','ADC','SUB','SBB','ANA','XRA','ORA','CMP','INR','DCR'].includes(m))return mem?['OF','MR',...(m==='INR'||m==='DCR'?['MW']:[])]:['OF'];if(['ADI','ACI','SUI','SBI','ANI','XRI','ORI','CPI'].includes(m))return ['OF','MR'];
 if(['INX','DCX','DAD'].includes(m))return ['OF','BI'];if(['JMP',...COND.map(x=>'J'+x)].includes(m))return ['OF','MR','MR'];
 if(m==='CALL'||COND.map(x=>'C'+x).includes(m))return m!=='CALL'&&!taken?['OF','MR','MR']:['OF','MR','MR','BI','MW','MW'];
 if(m==='RET'||COND.map(x=>'R'+x).includes(m))return m!=='RET'&&!taken?['OF']:['OF','MR','MR'];if(/^RST/.test(m))return ['OF','BI','MW','MW'];
 if(m==='PUSH')return ['OF','BI','MW','MW'];if(m==='POP')return ['OF','MR','MR'];if(m==='XTHL')return ['OF','MR','MR','MW','MW'];if(m==='IN')return ['OF','MR','IR'];if(m==='OUT')return ['OF','MR','IW'];return ['OF'];
}

function bytesFor(p){const m=p.mnemonic;if(['MVI','ADI','ACI','SUI','SBI','ANI','XRI','ORI','CPI','IN','OUT'].includes(m))return 2;if(['LXI','LDA','STA','LHLD','SHLD','JMP','CALL',...COND.map(x=>'J'+x),...COND.map(x=>'C'+x)].includes(m))return 3;return 1}
function immediateBytes(p){const n=bytesFor(p),raw=p.operands.at(-1);if(n===1)return[];const v=hex(raw,n===2?8:16);return n===2?[v]:[v&255,v>>8]}
function addrForCycle(code,index,pc,p){if(code==='OF')return pc;if(code==='MR'&&index<=bytesFor(p)-1)return pc+index;if(['IR','IW'].includes(code))return hex(p.operands.at(-1),8);if(['MR','MW'].includes(code)&&p.def.forms.includes('addr'))return hex(p.operands.at(-1),16);return null}

export function generateInstruction(input,{pc=0xA000,taken=true}={}){const p=typeof input==='string'?parseInstruction(input):input;const op=opcodeOf(p),codes=planFor(p,taken),imm=immediateBytes(p),cycles=codes.map((code,i)=>{const d=CYCLE_DEFS[code],address=addrForCycle(code,i,pc,p);let data=null;if(code==='OF')data=op;else if(code==='MR'&&i<=imm.length)data=imm[i-1];else if(code==='IR'||code==='IW')data='PORT DATA';else if(code==='MR'||code==='MW')data='DATA';const states=Array.from({length:d.t},(_,j)=>({label:`T${j+1}`,ale:j===0?1:0,rd:d.kind==='read'&&j>0&&j<3?0:1,wr:d.kind==='write'&&j>0&&j<3?0:1,io:d.io,s1:d.s1,s0:d.s0,address:j===0&&address!=null?fmt(address,d.io?2:4):j===0?'HL/SP':'—',data:j===0?'Address':j===1&&data!=null?(typeof data==='number'?fmt(data,2):data):j===2&&data!=null?(typeof data==='number'?fmt(data,2):data):'—',note:j===0?'Address appears; ALE latches the multiplexed low address.':j===1&&d.kind==='read'?'RD̅ is asserted; the addressed device drives the data bus.':j===1&&d.kind==='write'?'WR̅ is asserted; the processor drives the data bus.':j===2&&d.kind!=='idle'?'Transfer completes and the active-low control returns high.':'Internal decode or execution continues.'}));return {...d,code,index:i+1,address,data,states}});const flat=cycles.flatMap((c)=>c.states.map((s)=>({...s,cycle:c})));return {parsed:p,opcode:op,bytes:bytesFor(p),cycles,states:flat,tstates:flat.length,pc,taken,description:p.def.description,flags:p.def.flags,references:[REFERENCES.ga,REFERENCES.rh]}}
export function generateProgram(source,{pc=0xA000,taken=true}={}){const lines=source.split(/\r?\n/).map(x=>x.trim()).filter(x=>x&&!x.startsWith(';'));if(!lines.length)throw Error('Enter at least one instruction.');let at=pc;const instructions=lines.map((line,i)=>{try{const x=generateInstruction(line,{pc:at,taken});at+=x.bytes;return x}catch(e){throw Error(`Line ${i+1}: ${e.message}`)}});return {instructions,states:instructions.flatMap((x,ii)=>x.states.map(s=>({...s,instructionIndex:ii}))),cycles:instructions.flatMap((x,ii)=>x.cycles.map(c=>({...c,instructionIndex:ii}))),bytes:instructions.reduce((n,x)=>n+x.bytes,0),tstates:instructions.reduce((n,x)=>n+x.tstates,0)}}
export function parseAddress(s){return hex(s,16)}
export const VALID_FORM_COUNT=INSTRUCTIONS.reduce((n,x)=>n+x.forms.length,0);
