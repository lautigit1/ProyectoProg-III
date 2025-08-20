document.addEventListener('DOMContentLoaded', () => {
    const carritoContainer = document.getElementById('carrito-detallado-container');
    const totalCompraElement = document.getElementById('total-compra');
    
    const carrito = JSON.parse(localStorage.getItem('carrito')) || [];

    if (carrito.length === 0) {
        carritoContainer.innerHTML = '<p>Tu carrito está vacío. <a href="index.html" style="color: blue; text-decoration: underline;">Volver a la tienda</a>.</p>';
        totalCompraElement.textContent = 'Total: $0.00';
        return;
    }

    let total = 0;
    
    const tabla = document.createElement('table');
    tabla.innerHTML = `
        <thead>
            <tr>
                <th>Producto</th>
                <th style="text-align: center;">Cantidad</th>
                <th style-align: right;">Precio Unitario</th>
                <th style="text-align: right;">Subtotal</th>
            </tr>
        </thead>
        <tbody></tbody>
    `;
    const tbody = tabla.querySelector('tbody');

    carrito.forEach(item => {
        const subtotal = item.precio * item.cantidad;
        total += subtotal;
        const fila = document.createElement('tr');
        fila.innerHTML = `
            <td>
                <div style="display: flex; align-items: center;">
                    <img src="${item.imagen}" alt="${item.nombre}">
                    <span>${item.nombre}</span>
                </div>
            </td>
            <td style="text-align: center;">${item.cantidad}</td>
            <td style="text-align: right;">$${item.precio.toFixed(2)}</td>
            <td style="text-align: right;"><b>$${subtotal.toFixed(2)}</b></td>
        `;
        tbody.appendChild(fila);
    });

    carritoContainer.appendChild(tabla);
    totalCompraElement.textContent = `Total: $${total.toFixed(2)}`;
});