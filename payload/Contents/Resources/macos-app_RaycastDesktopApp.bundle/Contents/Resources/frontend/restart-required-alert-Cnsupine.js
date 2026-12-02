
!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="61cdd8ec-dc50-54a5-bf96-ba44ea1e1092")}catch(e){}}();
import{$p as e,Gs as t,Zp as n,ks as r,qp as i,vl as a,xl as o}from"./settings-window-CG54MNqc.js";function s(s){t.open({icon:i.internal[r()],title:"需要重启",description:"需要重启才能应用更改。",primaryAction:{title:"立即重启",action:async()=>{a.open({title:o(`Restarting Raycast`),variant:`pending`});try{await s.restart?.(),await e.ipc.host.raycast.restart()}catch(e){n.error(`app`,`Failed to restart application`,{error:e})}}},dismissAction:{action:async()=>await s.dismiss?.()}})}export{s as t};
//# sourceMappingURL=restart-required-alert-Cnsupine.js.map
//# debugId=61cdd8ec-dc50-54a5-bf96-ba44ea1e1092
