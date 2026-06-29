import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductoCard } from '../../components/producto-card/producto-card';
import { Producto } from '../../models/productos/productos';

@Component({
  selector: 'app-productos',
  imports: [RouterLink,ProductoCard],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
}) 

export class Productoscomponent {

 
  productos:Producto[]=[
    {id:1, nombre:"Yara Rosa Claro", precio:20000, pago:"transferencia/Mercado Pago",imagen:"rosa.jpg"},
    {id:2, nombre:"Yara azul", precio:20000,pago:"transferencia/Mercado Pago",imagen:"perfume3.jpg"},
    {id:3, nombre:"Yara Rosa Fuerte", precio:20000,pago:"transferencia/Mercado Pago",imagen:"perfume.jpg"},
    {id:4, nombre:"Yara Negro", precio:20000,pago:"transferencia/Mercado Pago",imagen:"negroo.jpg"},
    {id:5, nombre:"touubers", precio:20000,pago:"transferencia/Mercado Pago",imagen:"dulce.png"},
    {id:6, nombre:"Yara Naranja", precio:20000,pago:"transferencia/Mercado Pago",imagen:"naranja.webp" },
  {id:7, nombre:"Yara Blanco", precio:20000,pago:"transferencia/Mercado Pago",imagen:"blanco.jpg"},
  {id:8, nombre:"Yara bordo", precio:20000,pago:"transferencia/Mercado Pago",imagen:"bordo.jpg"},
  ]
          
comprado1=false;
comprado2=false;
comprado3=false;
comprado4=false;
comprado5=false;
comprado6=false;
comprado7=false;
comprado8=false;
mensaje :string=""
onAgregar(productos:Producto):void{
  this.mensaje=`"${productos.nombre}"producto agrgado al carrito`;
}

}

