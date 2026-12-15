const utf8 = new TextEncoder();
const decode = new TextDecoder();
const base64 = bytes => {
  let text = "";
  for(let i=0;i<bytes.length;i+=8192)text+=String.fromCharCode(...bytes.subarray(i,i+8192));
  return btoa(text);
};
export async function keys(handle,password) {
  const input = await crypto.subtle.importKey("raw",utf8.encode(password),"PBKDF2",false,["deriveBits"]);
  const bits = new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",iterations:600000,salt:utf8.encode("Kinzo account v1/"+handle)},input,1024));
  const proof = Array.from(bits.slice(0,32),b=>b.toString(16).padStart(2,"0")).join("");
  const key = await crypto.subtle.importKey("raw",bits.slice(32,64),"AES-GCM",false,["encrypt","decrypt"]);
  const studentCode=Array.from(bits.slice(64,76),b=>b.toString(16).padStart(2,"0")).join("").toUpperCase();
  const schoolKey=base64(bits.slice(96));
  bits.fill(0);
  return {proof,key,studentCode,schoolKey};
}
export async function seal(key,owner,label,value) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const algorithm = {name:"AES-GCM",iv,additionalData:utf8.encode(JSON.stringify([owner,label]))};
  const data = await crypto.subtle.encrypt(algorithm,key,utf8.encode(value));
  const envelope = new Uint8Array(12+data.byteLength);
  envelope.set(iv); envelope.set(new Uint8Array(data),12);
  return base64(envelope);
}
export async function open(key,owner,label,ciphertext) {
  const data = Uint8Array.from(atob(ciphertext),c=>c.charCodeAt(0));
  return decode.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:data.slice(0,12),additionalData:utf8.encode(JSON.stringify([owner,label]))},key,data.slice(12)));
}
