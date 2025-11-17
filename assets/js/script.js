async function buscarMoneda() {
    let cantidad = document.getElementById('cantidad').value;
    let moneda = document.getElementById('moneda').value;
    
    if(cantidad == "" || cantidad <= 0) {
        document.getElementById('error-texto').innerHTML = 'Ingresa una cantidad válida';
        document.getElementById('error').style.display = 'block';
        return;
    }
    
    try {
        let res = await fetch('https://mindicador.cl/api/' + moneda);
        let datos = await res.json();
        
        let valor = datos.serie[0].valor;
        let conversion = cantidad / valor;
        let resultado = conversion.toFixed(2);
        
        document.getElementById('resultado-texto').innerHTML = 'Resultado: $' + resultado;
        document.getElementById('error').style.display = 'none';
        
       
        let serie = datos.serie.slice(0, 10);
        serie = serie.reverse();
        
        let labels = [];
        let values = [];
        
        for(let i = 0; i < serie.length; i++) {
            let fecha = new Date(serie[i].fecha);
            labels.push(fecha.toLocaleDateString());
            values.push(serie[i].valor);
        }
        
        document.getElementById('grafico-container').innerHTML = '<h3>Historial de los últimos 10 días</h3><canvas id="myChart"></canvas>';
        
        let canvas = document.getElementById('myChart');
        let myChart = new Chart(canvas, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Historial últimos 10 días',
                    data: values,
                    borderColor: 'red',
                    backgroundColor: 'rgba(255, 0, 0, 0.1)'
                }]
            }
        });
        
        document.getElementById('grafico-container').style.display = 'block';
        
    } catch (error) {
        document.getElementById('error-texto').innerHTML = 'Error: ' + error.message;
        document.getElementById('error').style.display = 'block';
    }
}

document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('convertir').addEventListener('click', buscarMoneda);
});
