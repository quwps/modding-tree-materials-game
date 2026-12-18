// Prism Drift | The Modding Tree 2.7
let modInfo = {
 name:"Prism Drift", id:"prism-drift-tmt", author:"quwps", pointsName:"crystal units",
 initialStartPoints:new Decimal(0), offlineLimit:1e9, modFiles:["layers.js"],
 discordLink:"", discordName:""
}
let VERSION={num:2,name:"Crystal Tree"}
let changelog="2.0 · The Modding Tree edition. Automatic migration from Prism Drift 1."
let winText="The sky is alive."
var layoutInfo={startTab:"lab",startNavTab:"none",showTree:false,treeLayout:[["lab"],["ions","medals"],["atlas"]]}
var displayThings=[], backgroundStyle={}, doNotCallTheseFunctionsEveryTick=[]
function addedPlayerData(){return {}}
function getStartPoints(){return new Decimal(0)}
// Phase transitions and changing rates are integrated by the lab layer.
function canGenPoints(){return false}
function getPointGen(){return decimalZero}
function isEndgame(){return !!player.lab.run.finish}
function maxTickLength(){return Number.MAX_SAFE_INTEGER}
function fixOldSave(){}
