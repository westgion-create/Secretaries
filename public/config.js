// Offices and zones. Edit here to add or rename a zone. The region is filled in automatically from the zone.
var OFFICES=["General Secretary","Assistant General Secretary","Zonal Secretary"];
var ZONES={
 "Northwest":["Abuja","Zamfara","Niger","Nasarawa","Kaduna"],
 "Northeast":["Gombe","Plateau","Taraba","Bauchi","Adamawa"],
 "Western":["Delta","Lagos","Edo","Ogun","Oyo","Osun","Kwara"],
 "Eastern":["Abia","Akwa Ibom","Anambra","Bayelsa","Benue","Cross River South","Cross River North","Ebonyi","Enugu","Imo","Rivers"]
};
function regionOf(z){for(var r in ZONES)if(ZONES[r].indexOf(z)>-1)return r;return ""}
function normPhone(v){var d=String(v||"").replace(/\D/g,"");if(d.indexOf("00")===0)d=d.slice(2);if(d.charAt(0)==="0")d="234"+d.slice(1);return d}
