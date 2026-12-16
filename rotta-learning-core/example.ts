import { nextAction, overallProgress, type ProgressFacts } from "./src/lib/progression.ts";
import { studyEstimate } from "./src/lib/study.ts";
import { decideAttemptStatus } from "./src/lib/assessment.ts";

const fatti: ProgressFacts = { passedLessons: new Set(), approvedLevels: new Set() };
console.log("Prossima azione:", nextAction("ux", fatti));
console.log("Avanzamento:", overallProgress("ux", fatti));
console.log("Tempo stimato (4 ore alla settimana):", studyEstimate("ux", fatti, 4));
console.log("Esito del test:", decideAttemptStatus(80, "pass"));
