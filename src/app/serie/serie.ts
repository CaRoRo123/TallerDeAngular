export class Serie{


    id : number;
    name : String;
    channel : String;
    seasons : number; 
    description : string;
    webpage: string;
    poster : string;

    public constructor(posicion: number,nombre:String,  canal:String, temporadas:number,descripcion : string, link: string,imagen : string){
        this.id = posicion;
        this.name = nombre;
        this.channel = canal;
        this.seasons = temporadas;
        this.description = descripcion;
        this.poster = imagen;
        this.webpage = link;


    }


}
