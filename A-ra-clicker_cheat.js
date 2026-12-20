// Este hack es para tener las monedas que quieras y los clicks que quieras. 
// NOTA: El hack "Desactivar límite de caracteres" es para el campo del nombre en el ranking". 

// Forma con interfaz gráfica (copiar TODO y pegar en la consola, tal como se explica en el README). 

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
        <h3>A ra clicker Hacks</h3>
        <h4>por <a href="https://github.com/Ant9bro">Ant9bro (GitHub)</a></h4>
        <button onclick="coinshack()" id="coinsHack">Cambiar monedas</button><br><br>
        <input type="text" id="coinsValue" placeholder="Monedas"><br><br>
        <button onclick="clickshack()" id="applyClicksChange">Cambiar clicks</button><br><br>
        <input type="text" id="clicksValue" placeholder="Clicks"><br><br>
        <button onclick="disablecharacterlimit()" id="disableCharacterLimit">Desactivar límite de caracteres</button><br><br>
    `;
    document.body.appendChild(hacks_gui);

    // Crear funciones de los hacks (esto también hay que copiarlo junto con la interfaz gráfica, si no solo tendrás unos botones que no sirven para nada)
    function coinshack(){
        const coinsValue = document.getElementById('coinsValue').value
        S.coins=coinsValue
        render()
    }
    
    function clickshack(){
        const clicksValue = document.getElementById('clicksValue').value
        S.clicks=clicksValue
        render()
    }

    function disablecharacterlimit(){
        const namediv = document.getElementsByClassName("item")[8]
        namediv.innerHTML = '<input id="nm" placeholder="Tu nombre (2-16 letras)"><button id="sv">Guardar nombre</button>'
        $("sv").onclick = function() {
                var v = $("nm").value;
                LB.name = v;
                $("nm").value = v;
                try {
                    localStorage.setItem("raName", v)
                } catch (e) {}
                lbInit();
                lbPush(true);
                renderRank()
            }
    }

    // Funciones en pruebas (NO COPIAR) <------------------------------------------------------------
    function registerinlb(name){
        localStorage.setItem("raName",name)
        lbPush(name)
        console.log("Anotado en las clasificaciones con el nombre ")
    }

        $("sv").onclick = function() {
                var v = $("nm").value;
                LB.name = v;
                $("nm").value = v;
                try {
                    localStorage.setItem("raName", v)
                } catch (e) {}
                lbInit();
                lbPush(true);
                renderRank()
            }
