import { OBSWebSocket } from 'obs-websocket-js';

process.loadEnvFile('./.env');

const { OBS_IP, OBS_PASSWORD, OBS_PORT } = process.env;

const obs = new OBSWebSocket();

await obs.connect(`ws://${OBS_IP}:${OBS_PORT}`, OBS_PASSWORD);

const scenes = await obs.call("GetSceneList").then((res) => res.scenes);

function changeScene(index) {
    if (index > scenes.length - 1 || typeof index !== "number") {
        return;
    }
    obs.call("SetCurrentProgramScene", scenes[index]);
    return scenes[index].sceneName;
}

function printSceneIndexes(s) {
    s.map((sceneItem, index) => {
        console.log(`${index+1}: ${sceneItem.sceneName}`);
   })
}

var stdin = process.stdin;

stdin.setRawMode( true );

stdin.resume();

stdin.setEncoding('utf-8');

printSceneIndexes(scenes);
stdin.on( 'data', (key) => {
    if (key === '\u0003') {
        process.exit();
    }
    const parsedKey = parseInt(key) - 1;
    if (parsedKey >= 0) {
        changeScene(parsedKey);
    }
});