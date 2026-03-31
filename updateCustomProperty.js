
//Gets a numeric CSS custom property value from an element (returns 0 if not set)
export function getCustomProperty(elem, prop){
  return parseFloat(getComputedStyle(elem).getPropertyValue(prop)) || 0
}

//Sets a CSS custom property on an element export function
export function setCustomProperty(elem, prop, value){
  elem.style.setProperty(prop,value)
}

//Adds a number to the current value of a CSS variable and updates it
export function incrementCustomProperty(elem, prop, inc){
  setCustomProperty(elem, prop, getCustomProperty(elem,prop) + inc)
}