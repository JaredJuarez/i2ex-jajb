package examen.demo.servidor.controller;

import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*", allowedHeaders = "*", methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.OPTIONS})
public class DescuentoController { 


    @PostMapping("/descuento")
    public String saludar(@RequestBody Map<String, String> body){
        Float valor = Float.parseFloat(body.get("valor"));
        Float porcentaje = Float.parseFloat(body.get("porcentaje"));
        Float descuento = valor * (porcentaje / 100);
        Float valorFinal = valor - descuento;
        return "El valor final con descuento es: " + valorFinal;
    }


}