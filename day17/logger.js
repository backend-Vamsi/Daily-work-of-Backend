import fs from "node:fs/promises";
import path from "node:path";
import chalk from "chalk";
export async function logResult(operation,result){
    const message=`${operation} = ${result}`;
    console.log(chalk.cyan.bold('[LOG]'),chalk.green(message));
    const logPath=path.join(process.cwd(),'history.txt');
    await fs.appendFile(logPath,`${new Date().toLocaleTimeString()} - ${message}\n`);
}