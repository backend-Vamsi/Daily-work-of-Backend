import {add,mul} from "./math.js";
console.log(add(2,3));
console.log(mul(5,4));
console.log("\n");

//built-in Node.js modules (os, path, and fs)
console.log("built-in Node.js modules (os, path, and fs)");
import os from "node:os";
import path from "node:path";
import fs from "node:fs/promises";
const info =`OS: ${os.platform()} | Free RAM: ${(os.freemem() / (1024**3)).toFixed(2)} GB`;
const filePath=path.join(process.cwd(),'practice.txt');
async function testcoreModules(){
    await  fs.writeFile(filePath,info);
    const data=await fs.readFile(filePath,'utf-8');
    console.log("Saved at:",filePath);
    console.log("File Content:",data);
}
testcoreModules();
console.log("\n");

//Third Party(node modules);
console.log("Third Party Chalk(node Module)");
import chalk from 'chalk';
console.log(chalk.green.bold('Success! Third-party module loaded.'));
console.log(chalk.blue('This text is blue!'));
console.log(chalk.bgYellow.black(' Warning: Practicing Node.js modules! '));
console.log("\n");

//organizing a multi module Node.js Application
console.log("organizing a Multi module Node.js Application");
import {addition,multiply} from "./math.js";
import {logResult} from "./logger.js";
async function runApp(){
    const sum =addition(5,10);
    await logResult('5+10',sum);
    const product=multiply(5,10);
    await logResult('5*10',product);
}
runApp();