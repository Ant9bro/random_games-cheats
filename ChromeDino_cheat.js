// Este hack te permite activar y desactivar noclip (anti perder), cambiar tu puntuación actial y cambiar tu máxima puntuación.

// Forma con interfaz gráfica (copiar TODO y pegar en la consola, tal como se explica en el README). Esta hack puede fallar un poco a veces.

    const hacks_gui = document.createElement('div');
    hacks_gui.style.position = 'fixed';
    hacks_gui.style.top = '10px';
    hacks_gui.style.left = '10px';
    hacks_gui.style.backgroundColor = 'rgba(255, 0, 0, 0.7)';
    hacks_gui.style.color = 'white';
    hacks_gui.style.padding = '10px';
    hacks_gui.style.zIndex = '1000';
    hacks_gui.style.borderRadius = '5px';
    hacks_gui.style.fontFamily = 'Arial, sans-serif';
    hacks_gui.innerHTML = `
        <h3>Chrome Dino Hacks</h3>
        <h4>por <a href="https://github.com/Ant9bro">Ant9bro (GitHub)</a></h4>
        <button onclick="enablenoclip()" id="enableNoclip">Activar Noclip (anti muerte)</button><br><br>
        <button onclick="disablenoclip()" id="disableNoclip">Desactivar Noclip</button><br><br>
        <button onclick="scorehack()" id="scoreHack">Cambiar puntos</button><br><br>
        <input type="text" id="scoreValue" placeholder="Puntos"><br><br>
        <button onclick="highesthack()" id="applyHighestChange">Cambiar máxima puntuación</button><br><br>
        <input type="text" id="highestValue" placeholder="Máxima puntuación"><br><br>
    `;
    document.body.appendChild(hacks_gui);

    // Crear funciones de los hacks (esto también hay que copiarlo junto con la interfaz gráfica, si no solo tendrás unos botones que no sirven para nada)
    function enablenoclip(){Runner.prototype.gameOver = function(){}}
    function disablenoclip(){Runner.prototype.gameOver = originalGameOver}
    function scorehack(){
        const scoreValue = document.getElementById('scoreValue').value
        Runner.instance_.distanceRan = scoreValue / Runner.instance_.distanceMeter.config.COEFFICIENT
    }
    function highesthack(){
        const highestValue = document.getElementById('highestValue').value
        Runner.instance_.highestScore = highestValue / Runner.instance_.distanceMeter.config.COEFFICIENT
        Runner.instance_.distanceMeter.setHighScore(Runner.instance_.highestScore)
    }
    // Guardar el código de la función de perder (el Desactivar Noclip necesita esto, así que también lo tienes que copiar)
    var originalGameOver = Runner.prototype.gameOver
