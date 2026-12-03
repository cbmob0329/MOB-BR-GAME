import test from 'node:test';
import assert from 'node:assert/strict';
import {ALL_GENERATION_47_CPU_TEAMS as masters} from '../data/cpu-roster-47-data.js?v=80';
import {validateCpuEdits,applyCpuEdits} from '../data/cpu-editor-settings.js?v=3';
test('role changes persist and leave design, portrait and source intact',()=>{const t=masters[0],p=t.members[0],s={version:1,teams:{[t.teamId]:{name:t.name,members:{[p.id]:{name:p.name,role:'SUP',design:{skill:{name:'技',effect:'効果'},ult:{name:'ULT',effect:'効果'},memo:'保持'}}}}}};const v=validateCpuEdits(JSON.parse(JSON.stringify(s)),masters),edited=applyCpuEdits(t,v);assert.equal(edited.members[0].role,'SUP');assert.equal(edited.members[0].image,p.image);assert.equal(t.members[0].role,'IGL');assert.equal(v.teams[t.teamId].members[p.id].design.memo,'保持');s.teams[t.teamId].members[p.id].role='UNKNOWN';assert.throws(()=>validateCpuEdits(s,masters));});
