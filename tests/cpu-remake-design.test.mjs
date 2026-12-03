import test from 'node:test';
import assert from 'node:assert/strict';
import {ALL_GENERATION_47_CPU_TEAMS as masters} from '../data/cpu-roster-47-data.js?v=80';
import {copyRemakeAbilities,emptyRemakeDesign} from '../data/cpu-remake-design.js?v=1';
import {validateCpuEdits} from '../data/cpu-editor-settings.js?v=3';
test('freeform skill, ULT and memo roundtrip with newlines and empty drafts',()=>{
 const t=masters[0],p=t.members[0],design={skill:{name:'自由な技',effect:'敵を押し戻す\n3秒間移動低下'},ult:{name:'究極技',effect:'味方を守るドーム'},memo:'演出案\n調整予定'};
 const s={version:1,teams:{[t.teamId]:{name:t.name,members:{[p.id]:{name:p.name,design}}}}};
 assert.deepEqual(validateCpuEdits(JSON.parse(JSON.stringify(s)),masters).teams[t.teamId].members[p.id].design,design);
 s.teams[t.teamId].members[p.id].design=emptyRemakeDesign();assert.doesNotThrow(()=>validateCpuEdits(s,masters));
});
test('copy to all 378 preserves names, stats and individual memos, without mutating saved settings',()=>{
 const t=masters[0],p=t.members[0],stats=Object.fromEntries(['stamina','mind','physical','aim','agility','technique','support'].map(k=>[k,20]));
 const original={version:1,teams:{[t.teamId]:{name:'チーム名維持',members:{[p.id]:{name:'名前維持',stats,design:{...emptyRemakeDesign(),memo:'個別メモ'}}}}}};
 const source={skill:{name:'共通スキル',effect:'好きな効果\n2行目'},ult:{name:'共通ULT',effect:'自由記述'},memo:'コピーしない'};
 const next=validateCpuEdits(copyRemakeAbilities(original,masters,source),masters);let count=0;
 for(const t of masters)for(const p of t.members){const d=next.teams[t.teamId].members[p.id].design;assert.deepEqual(d.skill,source.skill);assert.deepEqual(d.ult,source.ult);count++;}assert.equal(count,378);
 const saved=next.teams[t.teamId].members[p.id];assert.equal(saved.name,'名前維持');assert.deepEqual(saved.stats,stats);assert.equal(saved.design.memo,'個別メモ');assert.equal(original.teams[t.teamId].members[p.id].design.skill.name,'');
});
