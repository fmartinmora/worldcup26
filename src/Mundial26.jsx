import React, { useState, useEffect, useRef, useMemo } from "react";

/* ============================================================
   MUNDIAL 26 · EL BANQUILLO — v2
   · Convocatorias REALES (FIFA fantasy data, 2-jun-2026)
   · Modo Selección (clásico) + Modo Fantasy (drafta tu equipo)
   ============================================================ */

const PLAYERS=[["Rayan Aït-Nouri","ALG","DEF",4.9],["Ramy Bensebaini","ALG","DEF",4.4],["Samir Chergui","ALG","DEF",4],["Mohamed Tougaï","ALG","DEF",4],["Aïssa Mandi","ALG","DEF",3.9],["Jaouen Hadjam","ALG","DEF",3.8],["Zinéddine Belaïd","ALG","DEF",3.7],["Rafik Belghali","ALG","DEF",3.5],["Achref Abada","ALG","DEF",3.5],["Mohammed Amoura","ALG","DEL",6.2],["Amine Gouiri","ALG","DEL",6.2],["Ibrahim Maza","ALG","DEL",5.4],["Anis Hadj Moussa","ALG","DEL",5.3],["Farès Ghedjemis","ALG","DEL",4.4],["Ahmed Benbouali","ALG","DEL",4.2],["Oussama Benbot","ALG","POR",4.2],["Luca Zidane","ALG","POR",3.8],["Melvin Mastil","ALG","POR",3.5],["Riyad Mahrez","ALG","MED",6.5],["Farès Chaïbi","ALG","MED",6.2],["Houssem Aouar","ALG","MED",6],["Hicham Boudaoui","ALG","MED",5.5],["Nabil Bentaleb","ALG","MED",5.5],["Ramiz Zerrouki","ALG","MED",5.3],["Yacine Titraoui","ALG","MED",4.7],["Adil Boulbina","ALG","MED",4],["Cristian Romero","ARG","DEF",4.9],["Marcos Senesi","ARG","DEF",4.7],["Lisandro Martínez","ARG","DEF",4.6],["Nahuel Molina","ARG","DEF",4.4],["Nicolás Otamendi","ARG","DEF",4.4],["Nicolás Tagliafico","ARG","DEF",4.3],["Gonzalo Montiel","ARG","DEF",4.3],["Facundo Medina","ARG","DEF",4],["Lionel Messi","ARG","DEL",10],["Lautaro Martínez","ARG","DEL",8.8],["Julián Alvarez","ARG","DEL",8.6],["José Manuel López","ARG","DEL",5.3],["Emiliano Martínez","ARG","POR",5],["Gerónimo Rulli","ARG","POR",4.5],["Juan Musso","ARG","POR",4.3],["Enzo Fernández","ARG","MED",7.5],["Alexis Mac Allister","ARG","MED",6.6],["Thiago Almada","ARG","MED",6.5],["Valentín Barco","ARG","MED",6.2],["Giovani Lo Celso","ARG","MED",6.2],["Exequiel Palacios","ARG","MED",6],["Rodrigo De Paul","ARG","MED",5.9],["Nico Paz","ARG","MED",5.9],["Giuliano Simeone","ARG","MED",5.6],["Nico González","ARG","MED",5.6],["Leandro Paredes","ARG","MED",5.6],["Jacob Italiano","AUS","DEF",4.2],["Harry Souttar","AUS","DEF",4.1],["Jordan Bos","AUS","DEF",4],["Alessandro Circati","AUS","DEF",3.9],["Cameron Burgess","AUS","DEF",3.8],["Milos Degenek","AUS","DEF",3.8],["Aziz Behich","AUS","DEF",3.8],["Jason Geria","AUS","DEF",3.7],["Kai Trewin","AUS","DEF",3.5],["Lucas Herrington","AUS","DEF",3.5],["Nestory Irankunda","AUS","DEL",5.1],["Mohamed Touré","AUS","DEL",5],["Nishan Velupillay","AUS","DEL",4.4],["Tete Yengi","AUS","DEL",4.3],["Mathew Ryan","AUS","POR",4.1],["Paul Izzo","AUS","POR",3.6],["Patrick Beach","AUS","POR",3.5],["Cristian Volpato","AUS","MED",6],["Ajdin Hrustic","AUS","MED",5.7],["Awer Mabil","AUS","MED",5.6],["Jackson Irvine","AUS","MED",5.6],["Aiden O'Neill","AUS","MED",5.4],["Connor Metcalfe","AUS","MED",5.3],["Paul Okon","AUS","MED",4.7],["Cameron Devlin","AUS","MED",4.7],["Mathew Leckie","AUS","MED",4.7],["David Alaba","AUT","DEF",4.6],["Philipp Lienhart","AUT","DEF",4.3],["Alexander Prass","AUT","DEF",4.3],["Kevin Danso","AUT","DEF",4.3],["Stefan Posch","AUT","DEF",4.3],["Marco Friedl","AUT","DEF",4.3],["Phillipp Mwene","AUT","DEF",3.9],["David Affengruber","AUT","DEF",3.9],["Michael Svoboda","AUT","DEF",3.8],["Marko Arnautovic","AUT","DEL",6],["Michael Gregoritsch","AUT","DEL",6],["Sasa Kalajdzic","AUT","DEL",6],["Alexander Schlager","AUT","POR",4.6],["Patrick Pentz","AUT","POR",4.6],["Florian Wiegele","AUT","POR",3.5],["Marcel Sabitzer","AUT","MED",6.8],["Romano Schmid","AUT","MED",6],["Patrick Wimmer","AUT","MED",6],["Konrad Laimer","AUT","MED",5.8],["Nicolas Seiwald","AUT","MED",5.6],["Paul Wanner","AUT","MED",5.6],["Florian Grillitsch","AUT","MED",5.5],["Xaver Schlager","AUT","MED",5.5],["Alessandro Schöpf","AUT","MED",5.3],["Carney Chukwuemeka","AUT","MED",5],["Dejan Ljubicic","AUT","MED",5],["Thomas Meunier","BEL","DEF",4.8],["Maxim De Cuyper","BEL","DEF",4.7],["Timothy Castagne","BEL","DEF",4.7],["Arthur Theate","BEL","DEF",4.5],["Zeno Debast","BEL","DEF",4.3],["Koni De Winter","BEL","DEF",4.2],["Brandon Mechele","BEL","DEF",3.9],["Joaquin Seys","BEL","DEF",3.9],["Nathan Ngoy","BEL","DEF",3.7],["Romelu Lukaku","BEL","DEL",7.4],["Dodi Lukébakio","BEL","DEL",5.9],["Matias Fernandez-Pardo","BEL","DEL",5.6],["Thibaut Courtois","BEL","POR",4.9],["Senne Lammens","BEL","POR",4.6],["Mike Penders","BEL","POR",3.5],["Jérémy Doku","BEL","MED",7.5],["Kevin De Bruyne","BEL","MED",7.5],["Leandro Trossard","BEL","MED",6.6],["Youri Tielemans","BEL","MED",6.1],["Amadou Onana","BEL","MED",5.9],["Alexis Saelemaekers","BEL","MED",5.7],["Charles De Ketelaere","BEL","MED",5.6],["Hans Vanaken","BEL","MED",5.5],["Nicolas Raskin","BEL","MED",5.3],["Axel Witsel","BEL","MED",5],["Diego Moreira","BEL","MED",4.7],["Sead Kolasinac","BIH","DEF",4.3],["Amar Dedic","BIH","DEF",4.3],["Tarik Muharemovic","BIH","DEF",3.9],["Nikola Katic","BIH","DEF",3.8],["Stjepan Radeljic","BIH","DEF",3.7],["Dennis Hadzikadunic","BIH","DEF",3.7],["Nihad Mujakic","BIH","DEF",3.6],["Nidal Celik","BIH","DEF",3.5],["Ermedin Demirovic","BIH","DEL",6.2],["Edin Dzeko","BIH","DEL",6.1],["Jovo Lukic","BIH","DEL",5.6],["Haris Tabakovic","BIH","DEL",5.1],["Esmir Bajraktarevic","BIH","DEL",4.7],["Samed Bazdar","BIH","DEL",4.5],["Kerim Alajbegovic","BIH","DEL",4.2],["Nikola Vasilj","BIH","POR",4],["Martin Zlomislic","BIH","POR",3.5],["Mladen Jurkas","BIH","POR",3.5],["Amir Hadziahmetovic","BIH","MED",5.5],["Benjamin Tahirovic","BIH","MED",5.3],["Ivan Sunjic","BIH","MED",5.1],["Armin Gigovic","BIH","MED",5.1],["Ivan Basic","BIH","MED",5.1],["Dzenis Burnic","BIH","MED",4.9],["Amar Memic","BIH","MED",4.7],["Ermin Mahmic","BIH","MED",4.2],["Gabriel Magalhães","BRA","DEF",5.5],["Marquinhos","BRA","DEF",5.2],["Alex Sandro","BRA","DEF",4.5],["Ibañez","BRA","DEF",4.4],["Danilo","BRA","DEF",4.3],["Douglas Santos","BRA","DEF",4.3],["Bremer","BRA","DEF",4.3],["Léo Pereira","BRA","DEF",4.2],["Matheus Cunha","BRA","DEL",7.3],["Luiz Henrique","BRA","DEL",6.1],["Igor Thiago","BRA","DEL",5.9],["Rayan","BRA","DEL",5.6],["Endrick","BRA","DEL",5.5],["Ederson","BRA","POR",5],["Alisson Becker","BRA","POR",5],["Weverton","BRA","POR",4.5],["Vinícius Júnior","BRA","MED",10],["Raphinha","BRA","MED",8.2],["Neymar","BRA","MED",7.2],["Bruno Guimarães","BRA","MED",6.8],["Gabriel Martinelli","BRA","MED",6.5],["Lucas Paquetá","BRA","MED",6.5],["Casemiro","BRA","MED",6.3],["Éderson","BRA","MED",6.3],["Danilo (MED)","BRA","MED",5.6],["Fabinho","BRA","MED",5.2],["Steven Moreira","CPV","DEF",3.9],["Wagner Pina","CPV","DEF",3.8],["Pico","CPV","DEF",3.7],["Kelvin Pires","CPV","DEF",3.6],["Sidny Cabral","CPV","DEF",3.5],["Diney","CPV","DEF",3.5],["Stopira","CPV","DEF",3.5],["Logan Costa","CPV","DEF",3.5],["Ryan Mendes","CPV","DEL",4.9],["Jovane Cabral","CPV","DEL",4.9],["Dailon Livramento","CPV","DEL",4.9],["Nuno da Costa","CPV","DEL",4.7],["Garry Rodrigues","CPV","DEL",4.7],["Willy Semedo","CPV","DEL",4.5],["Vozinha","CPV","POR",3.9],["CJ dos Santos","CPV","POR",3.6],["Márcio da Rosa","CPV","POR",3.5],["Laros Duarte","CPV","MED",5.1],["Gilson Benchimol","CPV","MED",5],["Telmo Arcanjo","CPV","MED",4.9],["Deroy Duarte","CPV","MED",4.9],["Hélio Varela","CPV","MED",4.9],["Yannick Semedo","CPV","MED",4.7],["Kevin Pina","CPV","MED",4.7],["João Paulo","CPV","MED",4.6],["Jamiro Monteiro","CPV","MED",4.6],["Alphonso Davies","CAN","DEF",4.9],["Moïse Bombito","CAN","DEF",4.1],["Derek Cornelius","CAN","DEF",4],["Alistair Johnston","CAN","DEF",4],["Richie Laryea","CAN","DEF",3.9],["Alfie Jones","CAN","DEF",3.8],["Joel Waterman","CAN","DEF",3.7],["Luc De Fougerolles","CAN","DEF",3.5],["Jonathan David","CAN","DEL",7],["Cyle Larin","CAN","DEL",6.2],["Tajon Buchanan","CAN","DEL",5.5],["Promise David","CAN","DEL",5.4],["Liam Millar","CAN","DEL",5.1],["Tani Oluwaseyi","CAN","DEL",4.9],["Maxime Crépeau","CAN","POR",4],["Dayne St. Clair","CAN","POR",3.8],["Owen Goodman","CAN","POR",3.5],["Ismaël Koné","CAN","MED",6],["Jonathan Osorio","CAN","MED",5.6],["Mathieu Choinière","CAN","MED",5.3],["Jacob Shaffelburg","CAN","MED",5.2],["Nathan Saliba","CAN","MED",5.1],["Stephen Eustaquio","CAN","MED",5],["Ali Ahmed","CAN","MED",4.9],["Niko Sigur","CAN","MED",4.9],["Daniel Muñoz","COL","DEF",4.6],["Jhon Lucumí","COL","DEF",4.3],["Dávinson Sánchez","COL","DEF",4.3],["Yerry Mina","COL","DEF",4.2],["Déiver Machado","COL","DEF",3.9],["Johan Mojica","COL","DEF",3.9],["Santiago Arias","COL","DEF",3.9],["Willer Ditta","COL","DEF",3.7],["Cucho Hernández","COL","DEL",6.3],["Jhon Córdoba","COL","DEL",6.1],["Luis Suárez","COL","DEL",5.7],["Andrés Gómez","COL","DEL",4.9],["Camilo Vargas","COL","POR",4.3],["David Ospina","COL","POR",4],["Álvaro Montero","COL","POR",3.8],["Luis Díaz","COL","MED",8.1],["James Rodríguez","COL","MED",6.5],["Jhon Arias","COL","MED",6.3],["Jorge Carrascal","COL","MED",6.1],["Juan Fernando Quintero","COL","MED",5.6],["Jaminton Campaz","COL","MED",5.5],["Gustavo Puerta","COL","MED",5.3],["Jefferson Lerma","COL","MED",4.9],["Richard Ríos","COL","MED",4.7],["Juan Portilla","COL","MED",4.7],["Kevin Castaño","COL","MED",4.3],["Aaron Wan-Bissaka","COD","DEF",4.3],["Arthur Masuaku","COD","DEF",4.2],["Chancel Mbemba","COD","DEF",4.2],["Axel Tuanzebe","COD","DEF",4],["Joris Kayembe","COD","DEF",3.9],["Gédéon Kalulu","COD","DEF",3.9],["Dylan Batubinsika","COD","DEF",3.8],["Steve Kapuadi","COD","DEF",3.7],["Cédric Bakambu","COD","DEL",6.5],["Yoane Wissa","COD","DEL",6.2],["Simon Banza","COD","DEL",5.6],["Meschack Elia","COD","DEL",4.9],["Fiston Mayele","COD","DEL",4.9],["Nathanaël Mbuku","COD","DEL",4.5],["Brian Cipenga","COD","DEL",4.2],["Lionel Mpasi","COD","POR",4],["Matthieu Epolo","COD","POR",3.7],["Timothy Fayulu","COD","POR",3.6],["Théo Bongonda","COD","MED",6.2],["Edo Kayembe","COD","MED",5.6],["Noah Sadiki","COD","MED",5.3],["Charles Pickel","COD","MED",5.3],["Samuel Moutoussamy","COD","MED",5.1],["Ngal'ayel Mukau","COD","MED",4.9],["Aaron Tshibola","COD","MED",4.9],["Gaël Kakuta","COD","MED",4.6],["Evan Ndicka","CIV","DEF",4.4],["Wilfried Singo","CIV","DEF",4.4],["Ousmane Diomande","CIV","DEF",4.3],["Odilon Kossounou","CIV","DEF",4.3],["Ghislain Konan","CIV","DEF",4],["Christopher Opéri","CIV","DEF",4],["Guéla Doué","CIV","DEF",3.9],["Emmanuel Agbadou","CIV","DEF",3.9],["Yan Diomande","CIV","DEL",5.9],["Nicolas Pépé","CIV","DEL",5.9],["Elye Wahi","CIV","DEL",5.9],["Amad Diallo","CIV","DEL",5.9],["Simon Adingra","CIV","DEL",5.6],["Evann Guessand","CIV","DEL",5.3],["Oumar Diakité","CIV","DEL",5.3],["Ange-Yoan Bonny","CIV","DEL",4.9],["Bazoumana Touré","CIV","DEL",4.5],["Yahia Fofana","CIV","POR",4.2],["Alban Lafont","CIV","POR",4.1],["Mohamed Koné","CIV","POR",3.7],["Seko Fofana","CIV","MED",6.8],["Franck Kessie","CIV","MED",5.9],["Ibrahim Sangaré","CIV","MED",5.8],["Jean Michaël Seri","CIV","MED",5.5],["Parfait Guiagon","CIV","MED",4.9],["Christ Inao Oulaï","CIV","MED",4.6],["Josko Gvardiol","CRO","DEF",5],["Josip Stanisic","CRO","DEF",4.3],["Josip Sutalo","CRO","DEF",4.3],["Duje Caleta-Car","CRO","DEF",4],["Marin Pongracic","CRO","DEF",4],["Martin Erlic","CRO","DEF",3.9],["Luka Vuskovic","CRO","DEF",3.7],["Ante Budimir","CRO","DEL",6.8],["Andrej Kramaric","CRO","DEL",6.2],["Ivan Perisic","CRO","DEL",5.4],["Marco Pasalic","CRO","DEL",5.3],["Petar Musa","CRO","DEL",5.1],["Igor Matanovic","CRO","DEL",4.9],["Dominik Livakovic","CRO","POR",4.5],["Dominik Kotarski","CRO","POR",4.4],["Ivor Pandur","CRO","POR",3.9],["Martin Baturina","CRO","MED",6.5],["Mario Pasalic","CRO","MED",6.4],["Luka Modric","CRO","MED",6.2],["Nikola Vlasic","CRO","MED",6.1],["Mateo Kovacic","CRO","MED",6],["Nikola Moro","CRO","MED",5.6],["Kristijan Jakic","CRO","MED",5.6],["Luka Sucic","CRO","MED",4.9],["Toni Fruk","CRO","MED",4.9],["Petar Sucic","CRO","MED",4.2],["Livano Comenencia","CUW","DEF",4.5],["Leandro Bacuna","CUW","DEF",4],["Riechedly Bazoer","CUW","DEF",3.8],["Joshua Brenet","CUW","DEF",3.7],["Armando Obispo","CUW","DEF",3.7],["Deveron Fonville","CUW","DEF",3.7],["Shurandy Sambo","CUW","DEF",3.6],["Sherel Floranus","CUW","DEF",3.6],["Roshon van Eijma","CUW","DEF",3.5],["Ar'Jany Martha","CUW","DEF",3.5],["Juriën Gaari","CUW","DEF",3.5],["Tyrese Noslin","CUW","DEF",3.5],["Brandley Kuwas","CUW","DEL",4.4],["Sontje Hansen","CUW","DEL",4.4],["Kenji Gorré","CUW","DEL",4.2],["Jearl Margaritha","CUW","DEL",4.2],["Jürgen Locadia","CUW","DEL",4.1],["Gervane Kastaneer","CUW","DEL",4],["Jeremy Antonisse","CUW","DEL",4],["Eloy Room","CUW","POR",3.9],["Trevor Doornbusch","CUW","POR",3.6],["Tyrick Bodak","CUW","POR",3.5],["Juninho Bacuna","CUW","MED",5.1],["Godfried Roemeratoe","CUW","MED",4.7],["Kevin Felida","CUW","MED",4.5],["Tahith Chong","CUW","MED",4.2],["Ladislav Krejcí","CZE","DEF",4.4],["Tomás Holes","CZE","DEF",3.9],["David Jurásek","CZE","DEF",3.9],["Robin Hranác","CZE","DEF",3.9],["Jaroslav Zeleny","CZE","DEF",3.9],["David Zima","CZE","DEF",3.9],["Vladimír Coufal","CZE","DEF",3.6],["Stepán Chaloupek","CZE","DEF",3.5],["Patrik Schick","CZE","DEL",7.3],["Adam Hlozek","CZE","DEL",6.5],["Jan Kuchta","CZE","DEL",5.5],["Tomás Chory","CZE","DEL",5.3],["Mojmír Chytil","CZE","DEL",4.9],["Matej Kovár","CZE","POR",4.1],["Jindrich Stanek","CZE","POR",4],["Lukás Hornícek","CZE","POR",3.8],["Lukás Provod","CZE","MED",5.9],["Pavel Sulc","CZE","MED",5.9],["Tomás Soucek","CZE","MED",5.6],["Michal Sadílek","CZE","MED",5.6],["Lukás Cerv","CZE","MED",5.3],["Vladimír Darida","CZE","MED",5.3],["David Doudera","CZE","MED",5.1],["Denis Visinsky","CZE","MED",4.9],["Alexandr Sojka","CZE","MED",4.5],["Hugo Sochurek","CZE","MED",4.3],["Pervis Estupiñán","ECU","DEF",4.8],["Piero Hincapié","ECU","DEF",4.7],["Willian Pacho","ECU","DEF",4.4],["Ángelo Preciado","ECU","DEF",4.3],["Joel Ordóñez","ECU","DEF",3.9],["Félix Torres","ECU","DEF",3.9],["Jackson Porozo","ECU","DEF",3.8],["Yaimar Medina","ECU","DEF",3.5],["Enner Valencia","ECU","DEL",5.9],["Gonzalo Plata","ECU","DEL",5.6],["Kevin Rodríguez","ECU","DEL",4.9],["Alan Minda","ECU","DEL",4.9],["Jordy Caicedo","ECU","DEL",4.9],["Jeremy Arévalo","ECU","DEL",4],["Hernán Galíndez","ECU","POR",4.2],["Moisés Ramírez","ECU","POR",3.9],["Gonzalo Valle","ECU","POR",3.6],["Moisés Caicedo","ECU","MED",6.8],["Nilson Angulo","ECU","MED",6],["Alan Franco","ECU","MED",5.6],["Kendry Páez","ECU","MED",5.2],["Pedro Vite","ECU","MED",5.2],["John Yeboah","ECU","MED",5.1],["Denil Castillo","ECU","MED",4.9],["Jordy Alcívar","ECU","MED",4.9],["Anthony Valencia","ECU","MED",4.2],["Mohamed Abdelmonem","EGY","DEF",4],["Ahmed Fatouh","EGY","DEF",3.9],["Karim Hafez","EGY","DEF",3.9],["Mohamed Hany","EGY","DEF",3.6],["Ramy Rabia","EGY","DEF",3.6],["Hossam Abdelmaguid","EGY","DEF",3.6],["Tarek Alaa","EGY","DEF",3.5],["Yasser Ibrahim","EGY","DEF",3.5],["Omar Marmoush","EGY","DEL",7.8],["Trezeguet","EGY","DEL",5.6],["Haissem Hassan","EGY","DEL",4.6],["Hamza Abdelkarim","EGY","DEL",4.3],["Mohamed El Shenawy","EGY","POR",3.6],["El Mahdy Soliman","EGY","POR",3.6],["Mostafa Shobeir","EGY","POR",3.5],["Mohamed Alaa","EGY","POR",3.5],["Mohamed Salah","EGY","MED",10],["Ibrahim Adel","EGY","MED",5.9],["Mohanad Lasheen","EGY","MED",5.3],["Mahmoud Saber","EGY","MED",4.9],["Emam Ashour","EGY","MED",4.6],["Hamdi Fathy","EGY","MED",4.4],["Marwan Attia","EGY","MED",4.3],["Zizo","EGY","MED",4.3],["Nabil Emad Dunga","EGY","MED",4.3],["Mostafa Zico","EGY","MED",4.2],["Reece James","ENG","DEF",5.2],["Marc Guéhi","ENG","DEF",5.1],["Ezri Konsa","ENG","DEF",4.8],["Nico O'Reilly","ENG","DEF",4.7],["Tino Livramento","ENG","DEF",4.6],["John Stones","ENG","DEF",4.6],["Dan Burn","ENG","DEF",4.5],["Djed Spence","ENG","DEF",4.5],["Jarell Quansah","ENG","DEF",4.4],["Harry Kane","ENG","DEL",10.5],["Ollie Watkins","ENG","DEL",7.9],["Ivan Toney","ENG","DEL",7.5],["Noni Madueke","ENG","DEL",6.1],["Jordan Pickford","ENG","POR",4.8],["Dean Henderson","ENG","POR",4.2],["James Trafford","ENG","POR",4],["Bukayo Saka","ENG","MED",9.5],["Jude Bellingham","ENG","MED",8.3],["Eberechi Eze","ENG","MED",8],["Marcus Rashford","ENG","MED",7.5],["Morgan Rogers","ENG","MED",7.2],["Anthony Gordon","ENG","MED",7],["Declan Rice","ENG","MED",7],["Elliot Anderson","ENG","MED",6.5],["Kobbie Mainoo","ENG","MED",6.1],["Jordan Henderson","ENG","MED",5.1],["Jules Koundé","FRA","DEF",5.4],["Dayot Upamecano","FRA","DEF",5.3],["William Saliba","FRA","DEF",5.3],["Lucas Hernández","FRA","DEF",5.2],["Malo Gusto","FRA","DEF",5.1],["Theo Hernández","FRA","DEF",5],["Lucas Digne","FRA","DEF",5],["Ibrahima Konaté","FRA","DEF",4.9],["Maxence Lacroix","FRA","DEF",4.5],["Kylian Mbappé","FRA","DEL",10.5],["Marcus Thuram","FRA","DEL",7.5],["Jean-Philippe Mateta","FRA","DEL",6.5],["Mike Maignan","FRA","POR",5],["Brice Samba","FRA","POR",4.5],["Robin Risser","FRA","POR",3.5],["Ousmane Dembélé","FRA","MED",10],["Michael Olise","FRA","MED",9.5],["Rayan Cherki","FRA","MED",8],["Bradley Barcola","FRA","MED",8],["Désiré Doué","FRA","MED",7.5],["Aurélien Tchouaméni","FRA","MED",6.5],["Adrien Rabiot","FRA","MED",6.4],["Maghnes Akliouche","FRA","MED",6.4],["Warren Zaïre-Emery","FRA","MED",6.1],["Manu Koné","FRA","MED",6.1],["N'Golo Kanté","FRA","MED",5.1],["Antonio Rüdiger","GER","DEF",5.5],["Joshua Kimmich","GER","DEF",5.5],["Jonathan Tah","GER","DEF",5.3],["Nico Schlotterbeck","GER","DEF",5.3],["David Raum","GER","DEF",4.9],["Malick Thiaw","GER","DEF",4.7],["Nathaniel Brown","GER","DEF",4.7],["Waldemar Anton","GER","DEF",3.9],["Kai Havertz","GER","DEL",7.8],["Nick Woltemade","GER","DEL",7.2],["Deniz Undav","GER","DEL",6.6],["Maximilian Beier","GER","DEL",6.5],["Manuel Neuer","GER","POR",5],["Alexander Nübel","GER","POR",4.7],["Oliver Baumann","GER","POR",4.3],["Jamal Musiala","GER","MED",8],["Florian Wirtz","GER","MED",7.5],["Leroy Sané","GER","MED",7.4],["Jamie Leweling","GER","MED",6.4],["Nadiem Amiri","GER","MED",6.3],["Leon Goretzka","GER","MED",6.1],["Angelo Stiller","GER","MED",5.8],["Pascal Groß","GER","MED",5.6],["Felix Nmecha","GER","MED",5.6],["Aleksandar Pavlovic","GER","MED",5.5],["Assan Ouédraogo","GER","MED",4.5],["Abdul Baba","GHA","DEF",3.9],["Alidu Seidu","GHA","DEF",3.9],["Gideon Mensah","GHA","DEF",3.9],["Jerome Opoku","GHA","DEF",3.8],["Abdul Mumin","GHA","DEF",3.7],["Derrick Luckassen","GHA","DEF",3.7],["Kojo Peprah Oppong","GHA","DEF",3.5],["Jonas Adjetey","GHA","DEF",3.5],["Marvin Senaya","GHA","DEF",3.5],["Antoine Semenyo","GHA","DEL",7.2],["Abdul Fatawu","GHA","DEL",6.4],["Iñaki Williams","GHA","DEL",5.9],["Jordan Ayew","GHA","DEL",5.3],["Brandon Thomas-Asante","GHA","DEL",5.1],["Kamaldeen Sulemana","GHA","DEL",5.1],["Christopher Bonsu Baah","GHA","DEL",4.5],["Prince Adu","GHA","DEL",4],["Lawrence Ati Zigi","GHA","POR",4],["Benjamin Asare","GHA","POR",3.8],["Joseph Anang","GHA","POR",3.6],["Thomas Partey","GHA","MED",6.2],["Elisha Owusu","GHA","MED",5.3],["Ernest Nuamah","GHA","MED",5],["Augustine Boakye","GHA","MED",4.9],["Caleb Yirenkyi","GHA","MED",4.7],["Kwasi Sibo","GHA","MED",4.7],["Jean-Kévin Duverne","HAI","DEF",3.8],["Carlens Arcus","HAI","DEF",3.8],["Hannes Delcroix","HAI","DEF",3.7],["Ricardo Adé","HAI","DEF",3.5],["Martin Expérience","HAI","DEF",3.5],["Wilguens Paugain","HAI","DEF",3.5],["Duke Lacroix","HAI","DEF",3.5],["Keeto Thermoncy","HAI","DEF",3.5],["Garven Metusala","HAI","DEF",3.5],["Duckens Nazon","HAI","DEL",6],["Wilson Isidor","HAI","DEL",5],["Frantzdy Pierrot","HAI","DEL",4.7],["Derrick Etienne","HAI","DEL",4.4],["Louicius Deedson","HAI","DEL",4.2],["Yassin Fortuné","HAI","DEL",4.2],["Josué Casimir","HAI","DEL",4.2],["Lenny Joseph","HAI","DEL",4.2],["Ruben Providence","HAI","DEL",4],["Johny Placide","HAI","POR",3.9],["Alexandre Pierre","HAI","POR",3.6],["Josué Duverger","HAI","POR",3.5],["Jean-Ricner Bellegarde","HAI","MED",4.7],["Carl Sainté","HAI","MED",4.7],["Danley Jean Jacques","HAI","MED",4.7],["Dominique Simon","HAI","MED",4.3],["Woodensky Pierre","HAI","MED",4.2],["Ramin Rezaeian","IRN","DEF",4],["Hossein Kanani","IRN","DEF",3.9],["Milad Mohammadi","IRN","DEF",3.8],["Shoja Khalilzadeh","IRN","DEF",3.8],["Ehsan Hajisafi","IRN","DEF",3.7],["Saleh Hardani","IRN","DEF",3.7],["Ali Nemati","IRN","DEF",3.5],["Aria Yousefi","IRN","DEF",3.5],["Danial Eiri","IRN","DEF",3.5],["Mehdi Taremi","IRN","DEL",6.1],["Alireza Jahanbakhsh","IRN","DEL",5.3],["Saman Ghoddos","IRN","DEL",4.9],["Shahriyar Moghanlou","IRN","DEL",4.7],["Ali Alipour","IRN","DEL",4.6],["Dennis Dargahi","IRN","DEL",4.6],["Amirhossein Hosseinzadeh","IRN","DEL",4.5],["Alireza Beiranvand","IRN","POR",4.2],["Payam Niazmand","IRN","POR",3.9],["Hossein Hosseini","IRN","POR",3.8],["Mohammad Mohebi","IRN","MED",5.9],["Mehdi Ghayedi","IRN","MED",5.9],["Mehdi Torabi","IRN","MED",5.6],["Saeid Ezatolahi","IRN","MED",5.6],["Mohammad Ghorbani","IRN","MED",5.1],["Roozbeh Cheshmi","IRN","MED",4.8],["Amir Mohammad Razzaghinia","IRN","MED",4.2],["Merchas Doski","IRQ","DEF",3.8],["Frans Putros","IRQ","DEF",3.7],["Rebin Sulaka","IRQ","DEF",3.7],["Hussein Ali","IRQ","DEF",3.6],["Zaid Tahseen","IRQ","DEF",3.6],["Mustafa Saadoon","IRQ","DEF",3.6],["Munaf Younus","IRQ","DEF",3.5],["Akam Hashim","IRQ","DEF",3.5],["Ahmed Maknzi","IRQ","DEF",3.5],["Aymen Hussein","IRQ","DEL",5.3],["Mohanad Ali","IRQ","DEL",4.9],["Ali Jasim","IRQ","DEL",4.9],["Ali Al Hamadi","IRQ","DEL",4.7],["Youssef Amyn","IRQ","DEL",4.4],["Ali Yousif","IRQ","DEL",4.2],["Jalal Hassan","IRQ","POR",3.9],["Ahmed Basil","IRQ","POR",3.8],["Fahad Talib","IRQ","POR",3.7],["Zidane Iqbal","IRQ","MED",5.6],["Ibrahim Bayesh","IRQ","MED",5.6],["Amir Al Ammari","IRQ","MED",5.3],["Aimar Sher","IRQ","MED",5.3],["Kevin Yakob","IRQ","MED",5.1],["Zaid Ismael","IRQ","MED",4.4],["Marko Farji","IRQ","MED",4.4],["Ahmed Qasem","IRQ","MED",4.4],["Ritsu Doan","JPN","DEF",5.1],["Takehiro Tomiyasu","JPN","DEF",4.9],["Ko Itakura","JPN","DEF",4.5],["Yukinari Sugawara","JPN","DEF",4.4],["Tsuyoshi Watanabe","JPN","DEF",4.3],["Hiroki Ito","JPN","DEF",3.9],["Shogo Taniguchi","JPN","DEF",3.9],["Ayumu Seko","JPN","DEF",3.8],["Yuto Nagatomo","JPN","DEF",3.7],["Junnosuke Suzuki","JPN","DEF",3.5],["Ayase Ueda","JPN","DEL",7],["Koki Ogawa","JPN","DEL",4.9],["Shuto Machino","JPN","DEL",4.8],["Keisuke Goto","JPN","DEL",4.2],["Kento Shiogai","JPN","DEL",4],["Zion Suzuki","JPN","POR",4.3],["Keisuke Osako","JPN","POR",4],["Tomoki Hayakawa","JPN","POR",3.8],["Takefusa Kubo","JPN","MED",7],["Daichi Kamada","JPN","MED",5.8],["Keito Nakamura","JPN","MED",5.5],["Junya Ito","JPN","MED",5],["Daizen Maeda","JPN","MED",5],["Yuito Suzuki","JPN","MED",5],["Ao Tanaka","JPN","MED",5],["Kaishu Sano","JPN","MED",4.9],["Yazan Al Arab","JOR","DEF",3.7],["Abdallah Nasib","JOR","DEF",3.6],["Mohannad Abu Taha","JOR","DEF",3.5],["Mohammad Abu Hasheesh","JOR","DEF",3.5],["Husam Abu Al Dahab","JOR","DEF",3.5],["Mohammad Abu Ghoush","JOR","DEF",3.5],["Saleem Obaid","JOR","DEF",3.5],["Mohammad Abu Al Nadi","JOR","DEF",3.5],["Amer Jamous","JOR","DEF",3.5],["Ehsan Haddad","JOR","DEF",3.5],["Saed Al Rosan","JOR","DEF",3.5],["Anas Badawi","JOR","DEF",3.5],["Mousa Al Tamari","JOR","DEL",5.6],["Mohammad Abu Zraiq","JOR","DEL",4.2],["Mahmoud Al Mardi","JOR","DEL",4.2],["Ali Olwan","JOR","DEL",4.2],["Ali Azaizeh","JOR","DEL",4],["Odeh Fakhoury","JOR","DEL",4],["Yazeed  Abulaila","JOR","POR",3.9],["Abdallah Al Fakhouri","JOR","POR",3.6],["Nour Bani Ateyah","JOR","POR",3.6],["Nizar Al Rashdan","JOR","MED",4.9],["Mohammad Al Daoud","JOR","MED",4.7],["Noor Al Rawabdeh","JOR","MED",4.7],["Raja'ei Ayed","JOR","MED",4.5],["Ibrahim Sadeh","JOR","MED",4.4],["Kim Min-Jae","KOR","DEF",5],["Lee Gi-Hyuk","KOR","DEF",4.5],["Seol Young-Woo","KOR","DEF",4.2],["Kim Moon-Hwan","KOR","DEF",3.9],["Lee Han-Beom","KOR","DEF",3.7],["Lee Tae-Seok","KOR","DEF",3.7],["Cho Wi-Je","KOR","DEF",3.7],["Kim Tae-Hyeon","KOR","DEF",3.6],["Son Heung-Min","KOR","DEL",7.4],["Hwang Hee-Chan","KOR","DEL",6.1],["Cho Gue-Sung","KOR","DEL",5.3],["Oh Hyeon-Gyu","KOR","DEL",4.9],["Yang Hyun-Jun","KOR","DEL",4.7],["Eom Ji-Sung","KOR","DEL",4.6],["Jo Hyeon-Woo","KOR","POR",4.6],["Kim Seung-Gyu","KOR","POR",4.1],["Song Bum-Keun","KOR","POR",3.9],["Lee Jae-Sung","KOR","MED",6.2],["Lee Kang-In","KOR","MED",6.1],["Bae Jun-Ho","KOR","MED",5.9],["Hwang In-Beom","KOR","MED",5.8],["Paik Seung-Ho","KOR","MED",5.6],["Jens Castrop","KOR","MED",5.6],["Park Jin-Seob","KOR","MED",4.9],["Kim Jin-Gyu","KOR","MED",4.9],["Lee Dong-Gyeong","KOR","MED",4.9],["Johan Vásquez","MEX","DEF",4.7],["César Montes","MEX","DEF",4.7],["Jesús Gallardo","MEX","DEF",4.7],["Jorge Sánchez","MEX","DEF",4],["Israel Reyes","MEX","DEF",4],["Mateo Chávez","MEX","DEF",3.5],["Raúl Jiménez","MEX","DEL",7],["Santiago Giménez","MEX","DEL",6.8],["Julián Quiñones","MEX","DEL",5.6],["Alexis Vega","MEX","DEL",5.3],["Roberto Alvarado","MEX","DEL",5.3],["Guillermo Martínez","MEX","DEL",4.7],["Armando González","MEX","DEL",4.4],["Guillermo Ochoa","MEX","POR",4.2],["Carlos Acevedo","MEX","POR",4],["Raúl Rangel","MEX","POR",3.9],["Álvaro Fidalgo","MEX","MED",6.4],["César Huerta","MEX","MED",6.3],["Luis Chávez","MEX","MED",6.3],["Orbelín Pineda","MEX","MED",6.2],["Edson Álvarez","MEX","MED",6],["Érik Lira","MEX","MED",5.6],["Luis Romo","MEX","MED",5.5],["Brian Gutiérrez","MEX","MED",5],["Obed Vargas","MEX","MED",4.7],["Gilberto Mora","MEX","MED",4.5],["Achraf Hakimi","MAR","DEF",6],["Issa Diop","MAR","DEF",4.5],["Noussair Mazraoui","MAR","DEF",4.4],["Zakaria El Ouahdi","MAR","DEF",4.1],["Anass Salah-Eddine","MAR","DEF",3.9],["Chadi Riad","MAR","DEF",3.9],["Youssef Belammari","MAR","DEF",3.6],["Redouane Halhal","MAR","DEF",3.5],["Ayoub El Kaabi","MAR","DEL",5.9],["Soufiane Rahimi","MAR","DEL",5.6],["Amine Sbaï","MAR","DEL",4.8],["Chemsdine Talbi","MAR","DEL",4.4],["Ayoube Amaimouni-Echghouyab","MAR","DEL",4.3],["Gessime Yassine","MAR","DEL",4],["Yassine Bounou","MAR","POR",4.7],["Munir El Kajoui","MAR","POR",4],["Ahmed Tagnaouti","MAR","POR",3.5],["Ismael Saibari","MAR","MED",6.8],["Brahim Díaz","MAR","MED",6.4],["Azzedine Ounahi","MAR","MED",6.2],["Bilal El Khannouss","MAR","MED",6.2],["Sofyan Amrabat","MAR","MED",5.9],["Neil El Aynaoui","MAR","MED",5.6],["Ayyoub Bouaddi","MAR","MED",5.5],["Samir El Mourabet","MAR","MED",4.7],["Marwane Saadane","MAR","MED",4.7],["Denzel Dumfries","NED","DEF",5.7],["Virgil van Dijk","NED","DEF",5.5],["Micky van de Ven","NED","DEF",5.1],["Nathan Aké","NED","DEF",5],["Jan Paul van Hecke","NED","DEF",4.3],["Jorrel Hato","NED","DEF",4.3],["Lutsharel Geertruida","NED","DEF",4.3],["Cody Gakpo","NED","DEL",7.7],["Memphis Depay","NED","DEL",7.4],["Donyell Malen","NED","DEL",6.1],["Noa Lang","NED","DEL",5.9],["Brian Brobbey","NED","DEL",5.7],["Wout Weghorst","NED","DEL",5.5],["Bart Verbruggen","NED","POR",4.7],["Mark Flekken","NED","POR",4.7],["Robin Roefs","NED","POR",4.6],["Frenkie de Jong","NED","MED",7],["Quinten Timber","NED","MED",6.8],["Tijjani Reijnders","NED","MED",6.5],["Justin Kluivert","NED","MED",6.5],["Teun Koopmeiners","NED","MED",6.2],["Ryan Gravenberch","NED","MED",6.1],["Crysencio Summerville","NED","MED",5.3],["Marten de Roon","NED","MED",5.1],["Guus Til","NED","MED",4.9],["Mats Wieffer","NED","MED",4.8],["Liberato Cacace","NZL","DEF",4.1],["Michael Boxall","NZL","DEF",3.7],["Nando Pijnaker","NZL","DEF",3.7],["Tyler Bindon","NZL","DEF",3.6],["Francis de Vries","NZL","DEF",3.6],["Tim Payne","NZL","DEF",3.6],["Tommy Smith","NZL","DEF",3.6],["Callan Elliot","NZL","DEF",3.5],["Finn Surman","NZL","DEF",3.5],["Chris Wood","NZL","DEL",6.5],["Matthew Garbett","NZL","DEL",5],["Kosta Barbarouses","NZL","DEL",4.4],["Ben Waine","NZL","DEL",4.2],["Ben Old","NZL","DEL",4.2],["Jesse Randall","NZL","DEL",4],["Max Crocombe","NZL","POR",3.9],["Alex Paulsen","NZL","POR",3.8],["Michael Woud","NZL","POR",3.7],["Marko Stamenic","NZL","MED",5.6],["Ryan Thomas","NZL","MED",5.3],["Sarpreet Singh","NZL","MED",5.3],["Joe Bell","NZL","MED",5.1],["Alex Rufer","NZL","MED",4.9],["Callum McCowatt","NZL","MED",4.7],["Elijah Just","NZL","MED",4.2],["Lachlan Bayliss","NZL","MED",4],["Kristoffer Ajer","NOR","DEF",4.3],["Julian Ryerson","NOR","DEF",4.2],["Marcus Pedersen","NOR","DEF",4.1],["Leo Østigård","NOR","DEF",4.1],["David Møller Wolfe","NOR","DEF",4],["Fredrik Bjørkan","NOR","DEF",4],["Sondre Langås","NOR","DEF",4],["Torbjørn Heggem","NOR","DEF",3.7],["Henrik Falchener","NOR","DEF",3.5],["Erling Haaland","NOR","DEL",10.5],["Alexander Sørloth","NOR","DEL",6.8],["Andreas Schjelderup","NOR","DEL",6.2],["Jørgen Strand Larsen","NOR","DEL",5.6],["Ørjan Nyland","NOR","POR",4.2],["Egil Selvik","NOR","POR",3.8],["Sander Tangvik","NOR","POR",3.5],["Martin Ødegaard","NOR","MED",7.7],["Fredrik Aursnes","NOR","MED",6.5],["Kristian Thorstvedt","NOR","MED",6.2],["Antonio Nusa","NOR","MED",6.1],["Jens Petter Hauge","NOR","MED",5.9],["Morten Thorsby","NOR","MED",5.6],["Patrick Berg","NOR","MED",5.6],["Thelo Aasgaard","NOR","MED",5.5],["Oscar Bobb","NOR","MED",5.1],["Sander Berge","NOR","MED",4.7],["Amir Murillo","PAN","DEF",5],["José Córdoba","PAN","DEF",4],["Éric Davis","PAN","DEF",3.9],["Edgardo Fariña","PAN","DEF",3.9],["Fidel Escobar","PAN","DEF",3.8],["César Blackman","PAN","DEF",3.7],["Andrés Andrade","PAN","DEF",3.7],["Roderick Miller","PAN","DEF",3.5],["Jiovany Ramos","PAN","DEF",3.5],["Jorge Gutiérrez","PAN","DEF",3.5],["Cecilio Waterman","PAN","DEL",5],["Ismael Díaz","PAN","DEL",4.9],["José Fajardo","PAN","DEL",4.7],["Tomás Rodríguez","PAN","DEL",4.5],["César Yanis","PAN","DEL",4.4],["Azarías Londoño","PAN","DEL",4.4],["Alberto Quintero","PAN","DEL",4.2],["Luis Mejía","PAN","POR",4],["Orlando Mosquera","PAN","POR",3.9],["César Samudio","PAN","POR",3.6],["Adalberto Carrasquilla","PAN","MED",6.5],["Yoel Bárcenas","PAN","MED",5.6],["José Luis Rodríguez","PAN","MED",5.6],["Aníbal Godoy","PAN","MED",5.6],["Cristian Martínez","PAN","MED",5.3],["Carlos Harvey","PAN","MED",4.9],["Gustavo Gómez","PAR","DEF",4.6],["Júnior Alonso","PAR","DEF",4.1],["Omar Alderete","PAR","DEF",4.1],["Fabián Balbuena","PAR","DEF",4],["Gustavo Velázquez","PAR","DEF",3.8],["Juan José Cáceres","PAR","DEF",3.8],["José Canale","PAR","DEF",3.6],["Antonio Sanabria","PAR","DEL",6.5],["Isidro Pitta","PAR","DEL",5.9],["Ramón Sosa","PAR","DEL",5.3],["Álex Arce","PAR","DEL",4.9],["Gabriel Ávalos","PAR","DEL",4.9],["Gustavo Caballero","PAR","DEL",4.2],["Alexandro Maidana","PAR","DEL",4],["Roberto Fernández","PAR","POR",4],["Gastón Olveira","PAR","POR",3.8],["Orlando Gill","PAR","POR",3.5],["Diego Gómez","PAR","MED",6.8],["Julio Enciso","PAR","MED",6.6],["Miguel Almirón","PAR","MED",6],["Braian Ojeda","PAR","MED",5.6],["Damián Bobadilla","PAR","MED",5.5],["Matías Galarza","PAR","MED",4.8],["Alejandro Romero","PAR","MED",4.7],["Andrés Cubas","PAR","MED",4.7],["Maurício Magalhães Prado","PAR","MED",4.6],["Nuno Mendes","POR","DEF",5.8],["João Cancelo","POR","DEF",5.3],["Diogo Dalot","POR","DEF",5],["Rúben Dias","POR","DEF",5],["Gonçalo Inácio","POR","DEF",4.6],["Renato Veiga","POR","DEF",4.3],["Nélson Semedo","POR","DEF",4.3],["Tomás Araújo","POR","DEF",4.1],["Cristiano Ronaldo","POR","DEL",10],["Gonçalo Ramos","POR","DEL",7.5],["João Félix","POR","DEL",6.5],["Trincão","POR","DEL",5.9],["Gonçalo Guedes","POR","DEL",5.8],["Diogo Costa","POR","POR",4.9],["Rui Silva","POR","POR",4.7],["José Sá","POR","POR",4.7],["Bruno Fernandes","POR","MED",8.5],["Bernardo Silva","POR","MED",7.8],["Rafael Leão","POR","MED",7.8],["João Neves","POR","MED",6.5],["Pedro Neto","POR","MED",6.4],["Vitinha","POR","MED",6.4],["Matheus Nunes","POR","MED",6.1],["Rúben Neves","POR","MED",5.9],["Francisco Conceição","POR","MED",5.7],["Samú Costa","POR","MED",5.6],["Pedro Miguel","QAT","DEF",3.9],["Lucas Mendes","QAT","DEF",3.8],["Boualem Khoukhi","QAT","DEF",3.8],["Sultan Al Brake","QAT","DEF",3.7],["Homam El Amin","QAT","DEF",3.6],["Hashmi Al Hussain","QAT","DEF",3.5],["Issa Laye","QAT","DEF",3.5],["Akram Afif","QAT","DEL",5.9],["Ahmed Alaa","QAT","DEL",5.5],["Almoez Ali","QAT","DEL",5.3],["Mohammed Muntari","QAT","DEL",5.3],["Edmílson Junior","QAT","DEL",4.9],["Hassan Al Haydos","QAT","DEL",4.6],["Tahsin Jamshid","QAT","DEL",4.5],["Yusuf Abdurisag","QAT","DEL",4.4],["Ahmed Al Ganehi","QAT","DEL",4.2],["Meshaal Barsham","QAT","POR",4.1],["Salah Zakaria","QAT","POR",3.7],["Mahmud Abunada","QAT","POR",3.5],["Abdulaziz Hatem","QAT","MED",5.3],["Assim Madibo","QAT","MED",5.1],["Jassem Gaber","QAT","MED",5],["Karim Boudiaf","QAT","MED",4.9],["Ahmed Fathy","QAT","MED",4.7],["Ayoub Al Oui","QAT","MED",4.4],["Mohammad Al Mannai","QAT","MED",4.2],["Hassan Al Tambakti","KSA","DEF",4.5],["Saud Abdulhamid","KSA","DEF",4.1],["Moteb Al Harbi","KSA","DEF",4.1],["Jehad Thikri","KSA","DEF",4],["Abdulelah Al Amri","KSA","DEF",3.7],["Hassan Kadish","KSA","DEF",3.7],["Ali Majrashi","KSA","DEF",3.6],["Nawaf Bu Washl","KSA","DEF",3.5],["Ali Lajami","KSA","DEF",3.5],["Feras Al Brikan","KSA","DEL",5.3],["Abdullah Al Hamddan","KSA","DEL",4.9],["Khalid Al Ghannam","KSA","DEL",4.9],["Saleh Al Shehri","KSA","DEL",4.9],["Sultan Mandash","KSA","DEL",4.5],["Nawaf Al Aqidi","KSA","POR",4],["Ahmed Al Kassar","KSA","POR",3.9],["Mohammed Al Owais","KSA","POR",3.5],["Salem Al Dawsari","KSA","MED",7.2],["Aiman Yahya","KSA","MED",5.6],["Mohammed Abu Al Shamat","KSA","MED",5.5],["Nasser Al Dawsari","KSA","MED",5.2],["Mohamed Kanno","KSA","MED",5.1],["Abdullah Al Khaibari","KSA","MED",5.1],["Alaa Al Hejji","KSA","MED",5],["Ziyad Al Johani","KSA","MED",4.9],["Musab Al Juwayr","KSA","MED",4.1],["Andy Robertson","SCO","DEF",5],["Kieran Tierney","SCO","DEF",4.3],["Aaron Hickey","SCO","DEF",4.3],["Nathan Patterson","SCO","DEF",4],["Jack Hendry","SCO","DEF",3.9],["John Souttar","SCO","DEF",3.8],["Scott McKenna","SCO","DEF",3.8],["Anthony Ralston","SCO","DEF",3.8],["Dominic Hyam","SCO","DEF",3.6],["Grant Hanley","SCO","DEF",3.5],["Lawrence Shankland","SCO","DEL",5.5],["Ché Adams","SCO","DEL",5.4],["Ross Stewart","SCO","DEL",5.4],["George Hirst","SCO","DEL",4.6],["Lyndon Dykes","SCO","DEL",4.6],["Findlay Curtis","SCO","DEL",4],["Liam Kelly","SCO","POR",3.7],["Angus Gunn","SCO","POR",3.6],["Craig Gordon","SCO","POR",3.5],["Scott McTominay","SCO","MED",6.5],["John McGinn","SCO","MED",6],["Ryan Christie","SCO","MED",5.6],["Ben Gannon-Doak","SCO","MED",4.9],["Kenny McLean","SCO","MED",4.8],["Lewis Ferguson","SCO","MED",4.8],["Tyler Fletcher","SCO","MED",4.7],["Kalidou Koulibaly","SEN","DEF",4.9],["Mamadou Sarr","SEN","DEF",4.7],["Moussa Niakhaté","SEN","DEF",4.3],["El Hadji Malick Diouf","SEN","DEF",4.1],["Ismail Jakobs","SEN","DEF",4.1],["Abdoulaye Seck","SEN","DEF",3.8],["Antoine Mendy","SEN","DEF",3.7],["Nicolas Jackson","SEN","DEL",6.7],["Iliman Ndiaye","SEN","DEL",6.5],["Ismaïla Sarr","SEN","DEL",6.2],["Assane Diao","SEN","DEL",4.9],["Cherif Ndiaye","SEN","DEL",4.9],["Bamba Dieng","SEN","DEL",4.9],["Ibrahim Mbaye","SEN","DEL",4.4],["Édouard Mendy","SEN","POR",4.5],["Yehvann Diouf","SEN","POR",3.9],["Mory Diaw","SEN","POR",3.8],["Sadio Mané","SEN","MED",7.6],["Lamine Camara","SEN","MED",6.2],["Habib Diarra","SEN","MED",6.2],["Krépin Diatta","SEN","MED",6.1],["Pape Gueye","SEN","MED",5.9],["Pape Matar Sarr","SEN","MED",5.6],["Pathé Ciss","SEN","MED",5.6],["Idrissa Gueye","SEN","MED",4.9],["Bara Sapoko Ndiaye","SEN","MED",4.5],["Aubrey Modiba","RSA","DEF",3.7],["Thabang Matuludi","RSA","DEF",3.7],["Khuliso Mudau","RSA","DEF",3.6],["Nkosinathi Sibisi","RSA","DEF",3.6],["Bradley Cross","RSA","DEF",3.6],["Mbekezeli Mbokazi","RSA","DEF",3.5],["Khulumani Ndamane","RSA","DEF",3.5],["Ime Okon","RSA","DEF",3.5],["Samukele Kabini","RSA","DEF",3.5],["Olwethu Makhanya","RSA","DEF",3.5],["Lyle Foster","RSA","DEL",5.4],["Relebohile Mofokeng","RSA","DEL",4.9],["Oswin Appollis","RSA","DEL",4.9],["Evidence Makgopa","RSA","DEL",4.5],["Thapelo Maseko","RSA","DEL",4.2],["Ronwen Williams","RSA","POR",4.5],["Ricardo Goss","RSA","POR",3.7],["Sipho Chaine","RSA","POR",3.7],["Iqraam Rayners","RSA","MED",5.3],["Yaya Sithole","RSA","MED",5.1],["Thalente Mbatha","RSA","MED",4.9],["Tshepang Moremi","RSA","MED",4.9],["Kamogelo Sebelebele","RSA","MED",4.5],["Teboho Mokoena","RSA","MED",4.3],["Themba Zwane","RSA","MED",4.3],["Jayden Adams","RSA","MED",4],["Pedro Porro","ESP","DEF",5.5],["Aymeric Laporte","ESP","DEF",5.5],["Marcos Llorente","ESP","DEF",5.5],["Marc Cucurella","ESP","DEF",5.1],["Pau Cubarsí","ESP","DEF",5],["Alejandro Grimaldo","ESP","DEF",4.9],["Eric García","ESP","DEF",4.5],["Marc Pubill","ESP","DEF",4.2],["Mikel Oyarzabal","ESP","DEL",8.1],["Ferran Torres","ESP","DEL",7.8],["Borja Iglesias","ESP","DEL",6.8],["Víctor Muñoz","ESP","DEL",4],["David Raya","ESP","POR",5],["Unai Simón","ESP","POR",5],["Joan García","ESP","POR",4],["Lamine Yamal","ESP","MED",10],["Pedri","ESP","MED",8.1],["Nico Williams","ESP","MED",7.8],["Dani Olmo","ESP","MED",7.7],["Rodri","ESP","MED",7.5],["Fabián Ruiz","ESP","MED",6.8],["Gavi","ESP","MED",6.5],["Mikel Merino","ESP","MED",6.2],["Martín Zubimendi","ESP","MED",6.1],["Álex Baena","ESP","MED",6],["Yéremy Pino","ESP","MED",5.9],["Daniel Svensson","SWE","DEF",4.5],["Gabriel Gudmundsson","SWE","DEF",4.2],["Carl Starfelt","SWE","DEF",4.1],["Isak Hien","SWE","DEF",4.1],["Victor Lindelöf","SWE","DEF",4],["Gustaf Lagerbielke","SWE","DEF",3.7],["Hjalmar Ekdal","SWE","DEF",3.7],["Alexander Isak","SWE","DEL",8],["Viktor Gyökeres","SWE","DEL",7.8],["Anthony Elanga","SWE","DEL",5.8],["Benjamin Nygren","SWE","DEL",4.9],["Gustaf Nilsson","SWE","DEL",4.9],["Alexander Bernhardsson","SWE","DEL",4.9],["Kristoffer Nordfeldt","SWE","POR",3.9],["Viktor Johansson","SWE","POR",3.9],["Jacob Widell Zetterström","SWE","POR",3.7],["Mattias Svanberg","SWE","MED",6.1],["Ken Sema","SWE","MED",6],["Jesper Karlström","SWE","MED",5.6],["Yasin Ayari","SWE","MED",5.3],["Lucas Bergvall","SWE","MED",5.1],["Taha Ali","SWE","MED",4.9],["Eric Smith","SWE","MED",4.9],["Besfort Zeneli","SWE","MED",4.7],["Elliot Stroud","SWE","MED",4.7],["Herman Johansson","SWE","MED",4.4],["Manuel Akanji","SUI","DEF",5],["Ricardo Rodríguez","SUI","DEF",4.5],["Nico Elvedi","SUI","DEF",4.3],["Silvan Widmer","SUI","DEF",4.2],["Miro Muheim","SUI","DEF",4],["Eray Cömert","SUI","DEF",3.9],["Aurèle Amenda","SUI","DEF",3.7],["Luca Jaquez","SUI","DEF",3.5],["Breel Embolo","SUI","DEL",7.5],["Dan Ndoye","SUI","DEL",6.8],["Noah Okafor","SUI","DEL",5.9],["Cedric Itten","SUI","DEL",5.4],["Zeki Amdouni","SUI","DEL",4.9],["Gregor Kobel","SUI","POR",4.7],["Yvon Mvogo","SUI","POR",4.2],["Marvin Keller","SUI","POR",3.7],["Rubén Vargas","SUI","MED",6.8],["Granit Xhaka","SUI","MED",6.2],["Fabian Rieder","SUI","MED",6.2],["Djibril Sow","SUI","MED",6.1],["Denis Zakaria","SUI","MED",6.1],["Christian Fassnacht","SUI","MED",6.1],["Michel Aebischer","SUI","MED",5.9],["Remo Freuler","SUI","MED",5.9],["Johan Manzambi","SUI","MED",5.6],["Ardon Jashari","SUI","MED",5.2],["Moutaz Neffati","TUN","DEF",4.1],["Ali Abdi","TUN","DEF",4.1],["Montassar Talbi","TUN","DEF",3.9],["Yan Valery","TUN","DEF",3.9],["Omar Rekik","TUN","DEF",3.8],["Adem Arous","TUN","DEF",3.6],["Mohamed Amine Ben Hmida","TUN","DEF",3.6],["Dylan Bronn","TUN","DEF",3.6],["Raed Chikhaoui","TUN","DEF",3.5],["Ismaël Gharbi","TUN","DEL",4.6],["Elias Saad","TUN","DEL",4.5],["Firas Chaouat","TUN","DEL",4.4],["Sebastian Tounekti","TUN","DEL",4.4],["Hazem Mastouri","TUN","DEL",4.2],["Rayan Elloumi","TUN","DEL",4],["Khalil Ayari","TUN","DEL",4],["Abdelmouhib Chamakh","TUN","POR",4.1],["Aymen Dahmen","TUN","POR",3.9],["Sabri Ben Hessen","TUN","POR",3.5],["Anis Ben Slimane","TUN","MED",5.3],["Mortadha Ben Ouanes","TUN","MED",5],["Hadj Mahmoud","TUN","MED",4.9],["Elias Achouri","TUN","MED",4.8],["Hannibal Mejbri","TUN","MED",4.8],["Ellyes Skhiri","TUN","MED",4.7],["Rani Khedira","TUN","MED",4.7],["Kaan Ayhan","TUR","DEF",4.5],["Çaglar Söyüncü","TUR","DEF",4.4],["Zeki Çelik","TUR","DEF",4.3],["Ferdi Kadioglu","TUR","DEF",4.3],["Samet Akaydin","TUR","DEF",4.1],["Mert Müldür","TUR","DEF",4.1],["Ozan Kabak","TUR","DEF",4],["Eren Elmali","TUR","DEF",4],["Abdülkerim Bardakci","TUR","DEF",4],["Merih Demiral","TUR","DEF",4],["Kerem Aktürkoglu","TUR","DEL",6.2],["Baris Alper Yilmaz","TUR","DEL",6.1],["Oguz Aydin","TUR","DEL",5],["Yunus Akgün","TUR","DEL",4.9],["Deniz Gül","TUR","DEL",4.4],["Ugurcan Çakir","TUR","POR",4.2],["Altay Bayindir","TUR","POR",4],["Mert Günok","TUR","POR",4],["Hakan Çalhanoglu","TUR","MED",7.1],["Kenan Yildiz","TUR","MED",7],["Arda Güler","TUR","MED",7],["Orkun Kökçü","TUR","MED",6],["Irfan Can Kahveci","TUR","MED",5.9],["Can Uzun","TUR","MED",5.3],["Salih Özcan","TUR","MED",4.7],["Ismail Yüksek","TUR","MED",4.6],["Ronald Araujo","USA","DEF",5],["Joaquín Piquerez","USA","DEF",4.5],["José María Giménez","USA","DEF",4.4],["Matías Viña","USA","DEF",4.3],["Mathías Olivera","USA","DEF",4.3],["Guillermo Varela","USA","DEF",4.2],["Sebastián Cáceres","USA","DEF",4.2],["Santiago Bueno","USA","DEF",4.1],["Darwin Núñez","USA","DEL",7.5],["Brian Rodríguez","USA","DEL",6.2],["Federico Viñas","USA","DEL",5.9],["Rodrigo Aguirre","USA","DEL",5.6],["Agustín Canobbio","USA","DEL",5.3],["Sergio Rochet","USA","POR",4.1],["Fernando Muslera","USA","POR",4.1],["Santiago Mele","USA","POR",3.5],["Federico Valverde","USA","MED",7.5],["Giorgian de Arrascaeta","USA","MED",6.5],["Maxi Araújo","USA","MED",6.4],["Rodrigo Bentancur","USA","MED",6],["Rodrigo Zalazar","USA","MED",6],["Manuel Ugarte","USA","MED",5.9],["Nicolás de la Cruz","USA","MED",5.9],["Facundo Pellistri","USA","MED",5.2],["Emiliano Martínez","USA","MED",4.7],["Juan Manuel Sanabria","USA","MED",4.5],["Antonee Robinson","UZB","DEF",5],["Sergiño Dest","UZB","DEF",4.3],["Chris Richards","UZB","DEF",4.1],["Joe Scally","UZB","DEF",4.1],["Alexander Freeman","UZB","DEF",4],["Miles Robinson","UZB","DEF",4],["Tim Ream","UZB","DEF",3.9],["Mark McKenzie","UZB","DEF",3.9],["Auston Trusty","UZB","DEF",3.9],["Folarin Balogun","UZB","DEL",6],["Ricardo Pepi","UZB","DEL",5.9],["Haji Wright","UZB","DEL",5.3],["Max Arfsten","UZB","DEL",4.4],["Matt Freese","UZB","POR",4.2],["Matt Turner","UZB","POR",4],["Chris Brady","UZB","POR",3.5],["Christian Pulisic","UZB","MED",7],["Malik Tillman","UZB","MED",6.1],["Weston McKennie","UZB","MED",6.1],["Timothy Weah","UZB","MED",5.8],["Brenden Aaronson","UZB","MED",5.7],["Giovanni Reyna","UZB","MED",5.5],["Álex Zendejas","UZB","MED",5.5],["Tyler Adams","UZB","MED",5.3],["Cristian Roldan","UZB","MED",4.7],["Sebastian Berhalter","UZB","MED",4.7],["Abdukodir Khusanov","URU","DEF",4.3],["Rustam Ashurmatov","URU","DEF",3.7],["Sherzod Nasrullaev","URU","DEF",3.7],["Farrukh Sayfiev","URU","DEF",3.6],["Khojiakbar Alijonov","URU","DEF",3.6],["Umar Eshmurodov","URU","DEF",3.5],["Avazbek O'lmasaliev","URU","DEF",3.5],["Bekhruz Karimov","URU","DEF",3.5],["Jakhongir Urozov","URU","DEF",3.5],["Eldor Shomurodov","URU","DEL",6.5],["Igor Sergeev","URU","DEL",6.1],["Azizbek Amanov","URU","DEL",4.9],["Abduvokhid Ne'matov","URU","POR",4],["Utkir Yusupov","URU","POR",3.9],["Botirali Ergashev","URU","POR",3.5],["Abbosbek Fayzullaev","URU","MED",6.2],["Jaloliddin Masharipov","URU","MED",6.1],["Jamshid Iskanderov","URU","MED",5.7],["Oston Urunov","URU","MED",5.6],["Aziz G'aniev","URU","MED",5.3],["Odiljon Hamrobekov","URU","MED",5.3],["Dostonbek Khamdamov","URU","MED",5.1],["Otabek Shukurov","URU","MED",5],["Sherzod Esanov","URU","MED",4.7],["Akmal Mozgovoy","URU","MED",4.7],["Abdulla Abdullaev","URU","MED",4.2]];

// ---------- 48 selecciones, grupos reales ----------
const TEAMS = [
  { id: "MEX", name: "México", flag: "🇲🇽", g: "A", r: 78, host: true },
  { id: "RSA", name: "Sudáfrica", flag: "🇿🇦", g: "A", r: 68 },
  { id: "KOR", name: "Corea del Sur", flag: "🇰🇷", g: "A", r: 75 },
  { id: "CZE", name: "Chequia", flag: "🇨🇿", g: "A", r: 73 },
  { id: "CAN", name: "Canadá", flag: "🇨🇦", g: "B", r: 74, host: true },
  { id: "BIH", name: "Bosnia", flag: "🇧🇦", g: "B", r: 70 },
  { id: "QAT", name: "Catar", flag: "🇶🇦", g: "B", r: 66 },
  { id: "SUI", name: "Suiza", flag: "🇨🇭", g: "B", r: 78 },
  { id: "BRA", name: "Brasil", flag: "🇧🇷", g: "C", r: 87 },
  { id: "MAR", name: "Marruecos", flag: "🇲🇦", g: "C", r: 81 },
  { id: "HAI", name: "Haití", flag: "🇭🇹", g: "C", r: 62 },
  { id: "SCO", name: "Escocia", flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿", g: "C", r: 72 },
  { id: "USA", name: "Estados Unidos", flag: "🇺🇸", g: "D", r: 77, host: true },
  { id: "PAR", name: "Paraguay", flag: "🇵🇾", g: "D", r: 73 },
  { id: "AUS", name: "Australia", flag: "🇦🇺", g: "D", r: 72 },
  { id: "TUR", name: "Turquía", flag: "🇹🇷", g: "D", r: 76 },
  { id: "GER", name: "Alemania", flag: "🇩🇪", g: "E", r: 85 },
  { id: "CUW", name: "Curazao", flag: "🇨🇼", g: "E", r: 61 },
  { id: "CIV", name: "Costa de Marfil", flag: "🇨🇮", g: "E", r: 74 },
  { id: "ECU", name: "Ecuador", flag: "🇪🇨", g: "E", r: 77 },
  { id: "NED", name: "Países Bajos", flag: "🇳🇱", g: "F", r: 85 },
  { id: "JPN", name: "Japón", flag: "🇯🇵", g: "F", r: 79 },
  { id: "SWE", name: "Suecia", flag: "🇸🇪", g: "F", r: 73 },
  { id: "TUN", name: "Túnez", flag: "🇹🇳", g: "F", r: 70 },
  { id: "BEL", name: "Bélgica", flag: "🇧🇪", g: "G", r: 80 },
  { id: "EGY", name: "Egipto", flag: "🇪🇬", g: "G", r: 74 },
  { id: "IRN", name: "Irán", flag: "🇮🇷", g: "G", r: 73 },
  { id: "NZL", name: "Nueva Zelanda", flag: "🇳🇿", g: "G", r: 63 },
  { id: "ESP", name: "España", flag: "🇪🇸", g: "H", r: 91 },
  { id: "CPV", name: "Cabo Verde", flag: "🇨🇻", g: "H", r: 65 },
  { id: "KSA", name: "Arabia Saudí", flag: "🇸🇦", g: "H", r: 68 },
  { id: "URU", name: "Uruguay", flag: "🇺🇾", g: "H", r: 80 },
  { id: "FRA", name: "Francia", flag: "🇫🇷", g: "I", r: 89 },
  { id: "SEN", name: "Senegal", flag: "🇸🇳", g: "I", r: 77 },
  { id: "IRQ", name: "Irak", flag: "🇮🇶", g: "I", r: 63 },
  { id: "NOR", name: "Noruega", flag: "🇳🇴", g: "I", r: 79 },
  { id: "ARG", name: "Argentina", flag: "🇦🇷", g: "J", r: 90 },
  { id: "ALG", name: "Argelia", flag: "🇩🇿", g: "J", r: 75 },
  { id: "AUT", name: "Austria", flag: "🇦🇹", g: "J", r: 77 },
  { id: "JOR", name: "Jordania", flag: "🇯🇴", g: "J", r: 62 },
  { id: "POR", name: "Portugal", flag: "🇵🇹", g: "K", r: 86 },
  { id: "COD", name: "RD Congo", flag: "🇨🇩", g: "K", r: 69 },
  { id: "UZB", name: "Uzbekistán", flag: "🇺🇿", g: "K", r: 66 },
  { id: "COL", name: "Colombia", flag: "🇨🇴", g: "K", r: 79 },
  { id: "ENG", name: "Inglaterra", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", g: "L", r: 88 },
  { id: "CRO", name: "Croacia", flag: "🇭🇷", g: "L", r: 81 },
  { id: "GHA", name: "Ghana", flag: "🇬🇭", g: "L", r: 72 },
  { id: "PAN", name: "Panamá", flag: "🇵🇦", g: "L", r: 65 },
];
const makeT = () => Object.fromEntries(TEAMS.map(t => [t.id, { ...t }]));
let T = makeT(); // mapa runtime: el modo fantasy puede sobreescribir una entrada
const GROUPS = "ABCDEFGHIJKL".split("");

// ---------- Jugadores reales: rating derivado del precio fantasy ----------
function ratingOf(teamId, price) {
  const base = 46 + price * 4.8;
  return Math.round(Math.max(50, Math.min(97, 0.65 * base + 0.35 * (T[teamId]?.r ?? 70))));
}
const ALL_PLAYERS = PLAYERS.map(([name, team, pos, price]) => ({ name, team, pos, price, r: ratingOf(team, price) }));

function realSquad(teamId) {
  return ALL_PLAYERS.filter(p => p.team === teamId)
    .map(p => ({ name: p.name, pos: p.pos, r: p.r, price: p.price, energy: 100, yellow: 0, off: false }));
}

const rnd = (a, b) => a + Math.random() * (b - a);
const ri = (a, b) => Math.floor(rnd(a, b + 1));

const FORMATIONS = {
  "4-3-3": { DEF: 4, MED: 3, DEL: 3 },
  "4-4-2": { DEF: 4, MED: 4, DEL: 2 },
  "3-5-2": { DEF: 3, MED: 5, DEL: 2 },
  "4-2-3-1": { DEF: 4, MED: 5, DEL: 1 },
  "5-3-2": { DEF: 5, MED: 3, DEL: 2 },
  "3-4-3": { DEF: 3, MED: 4, DEL: 3 },
  "4-5-1": { DEF: 4, MED: 5, DEL: 1 },
};

function pickXI(squad, formation, locked) {
  const f = FORMATIONS[formation];
  const avail = squad.filter(p => !p.off);
  const need = { POR: 1, DEF: f.DEF, MED: f.MED, DEL: f.DEL };
  const lockedSet = new Set(locked || []);
  const xi = [];
  const taken = new Set();
  // 1) primero los titulares fijados por el usuario, respetando el cupo de su posición
  if (lockedSet.size) {
    for (const pos of ["POR", "DEF", "MED", "DEL"]) {
      const picks = avail.filter(p => lockedSet.has(p.name) && p.pos === pos).sort((a, b) => b.r - a.r);
      for (const p of picks) {
        if (xi.filter(x => x.pos === pos).length < need[pos]) { xi.push(p); taken.add(p.name); }
      }
    }
  }
  // 2) completar cada línea por rating
  for (const pos of ["POR", "DEF", "MED", "DEL"]) {
    const have = xi.filter(x => x.pos === pos).length;
    const more = avail.filter(p => p.pos === pos && !taken.has(p.name)).sort((a, b) => b.r - a.r).slice(0, need[pos] - have);
    more.forEach(p => { xi.push(p); taken.add(p.name); });
  }
  // 3) relleno si faltan efectivos en alguna línea (p. ej. Curazao con 4 MED)
  if (xi.length < 11) {
    const rest = avail.filter(p => !taken.has(p.name) && p.pos !== "POR").sort((a, b) => b.r - a.r);
    while (xi.length < 11 && rest.length) { const p = rest.shift(); xi.push(p); taken.add(p.name); }
  }
  // ordenar POR, DEF, MED, DEL para presentación
  const order = { POR: 0, DEF: 1, MED: 2, DEL: 3 };
  return xi.sort((a, b) => order[a.pos] - order[b.pos] || b.r - a.r);
}

function eff(p) { return p.r * (0.7 + 0.3 * p.energy / 100); }

function sidePower(side) {
  const xi = side.xi.filter(p => !p.off);
  const gk = xi.find(p => p.pos === "POR");
  const def = xi.filter(p => p.pos === "DEF");
  const med = xi.filter(p => p.pos === "MED");
  const del = xi.filter(p => p.pos === "DEL");
  const avg = arr => arr.length ? arr.reduce((s, p) => s + eff(p), 0) / arr.length : 40;
  const medP = avg(med);
  let atk = avg(del) * 0.65 + medP * 0.35;
  let dfn = avg(def) * 0.6 + medP * 0.25 + (gk ? eff(gk) : 40) * 0.15;
  const m = side.tactics.mentality;
  if (m === "ofensiva") { atk *= 1.15; dfn *= 0.88; }
  if (m === "defensiva") { atk *= 0.84; dfn *= 1.13; }
  if (side.tactics.pressing === "alta") { atk *= 1.07; }
  const numPen = Math.pow(xi.length / 11, 1.6);
  return { atk: atk * numPen, dfn: dfn * numPen, gk: gk ? eff(gk) : 40 };
}

// ---------- Simulación rápida (partidos de la IA) ----------
function poisson(l) { let L = Math.exp(-l), k = 0, p = 1; do { k++; p *= Math.random(); } while (p > L); return k - 1; }
function quickSim(aId, bId) {
  const a = T[aId], b = T[bId];
  const ha = a.host ? 2.5 : 0, hb = b.host ? 2.5 : 0;
  let d = (a.r + ha) - (b.r + hb);
  // rendimiento decreciente: una diferencia de 30 puntos no debe dar 8 goles
  d = Math.sign(d) * 9 * Math.tanh(Math.abs(d) / 12);
  const la = Math.max(0.25, 1.35 + d * 0.11);
  const lb = Math.max(0.25, 1.35 - d * 0.11);
  return { ga: poisson(la), gb: poisson(lb) };
}

// ---------- Motor minuto a minuto ----------
const CHANCE_TXT = ["¡Llegada clara!", "Remate desde la frontal", "Centro venenoso al área", "Jugada combinativa que acaba en disparo", "Contra rápida", "Falta peligrosa al borde del área"];
function newLiveMatch(homeSide, awaySide, ko) {
  return { min: 0, phase: "1T", ga: 0, gb: 0, feed: [{ min: 0, txt: "¡Arranca el partido!", type: "info" }], mom: 50, home: homeSide, away: awaySide, ko, finished: false, pens: null };
}

function stepMinute(m) {
  if (m.finished) return m;
  const s = { ...m, home: { ...m.home, xi: m.home.xi.map(p => ({ ...p })) }, away: { ...m.away, xi: m.away.xi.map(p => ({ ...p })) }, feed: [...m.feed] };
  s.min += 1;

  for (const side of [s.home, s.away]) {
    const drain = side.tactics.pressing === "alta" ? 0.78 : 0.55;
    side.xi.forEach(p => { if (!p.off) p.energy = Math.max(5, p.energy - drain * rnd(0.8, 1.2)); });
  }
  for (const side of [s.home, s.away]) {
    if (!side.ai) continue;
    if ((s.min === 60 || s.min === 75) && side.subsLeft > 0) aiSub(side, s);
  }

  const ph = sidePower(s.home), pa = sidePower(s.away);
  const momF = s.mom / 50;
  // ratio de fuerza atenuado y acotado: evita que una diferencia de nivel dispare goleadas irreales
  const ratio = (atk, dfn) => Math.max(0.55, Math.min(1.9, Math.pow(atk / dfn, 1.1)));
  const base = 0.034; // calibrado a ~2.6-2.8 goles/partido de media
  const pressBoost = (s.home.tactics.pressing === "alta" || s.away.tactics.pressing === "alta") ? 1.06 : 1;
  const pH = Math.min(0.075, base * ratio(ph.atk, pa.dfn) * (0.82 + 0.36 * momF) * pressBoost);
  const pA = Math.min(0.075, base * ratio(pa.atk, ph.dfn) * (0.82 + 0.36 * (2 - momF)) * pressBoost);

  const event = (side, opp, isHome) => {
    const oppP = isHome ? pa : ph;
    const conv = 0.34 * Math.min(1.4, Math.max(0.7, (isHome ? ph.atk : pa.atk) / oppP.gk));
    const roll = Math.random();
    const scorerPool = side.xi.filter(p => !p.off && p.pos !== "POR");
    const w = scorerPool.map(p => p.pos === "DEL" ? 6 : p.pos === "MED" ? 3 : 1);
    const tot = w.reduce((a, b) => a + b, 0);
    let r = Math.random() * tot, scorer = scorerPool[0];
    for (let i = 0; i < scorerPool.length; i++) { r -= w[i]; if (r <= 0) { scorer = scorerPool[i]; break; } }
    if (roll < conv) {
      if (isHome) s.ga++; else s.gb++;
      s.feed.push({ min: s.min, txt: `⚽ ¡¡GOOOL de ${side.team.name}!! Marca ${scorer.name}`, type: "goal", side: isHome ? "h" : "a" });
      s.mom = Math.max(8, Math.min(92, s.mom + (isHome ? 14 : -14)));
      s.goalFlash = { side: isHome ? "h" : "a", min: s.min };
    } else if (roll < conv + 0.25) {
      s.feed.push({ min: s.min, txt: `🧤 ¡Paradón del portero de ${opp.team.name}! ${scorer.name} no lo podía creer`, type: "chance" });
      s.mom = Math.max(8, Math.min(92, s.mom + (isHome ? 5 : -5)));
    } else if (roll < conv + 0.32) {
      s.feed.push({ min: s.min, txt: `🥅 ¡Al palo ${scorer.name}! Qué cerca ${side.team.name}`, type: "chance" });
      s.mom = Math.max(8, Math.min(92, s.mom + (isHome ? 6 : -6)));
    } else {
      s.feed.push({ min: s.min, txt: `${CHANCE_TXT[ri(0, CHANCE_TXT.length - 1)]} de ${side.team.name} (${scorer.name}), fuera`, type: "chance" });
      s.mom = Math.max(8, Math.min(92, s.mom + (isHome ? 3 : -3)));
    }
  };

  const r = Math.random();
  if (r < pH) event(s.home, s.away, true);
  else if (r < pH + pA) event(s.away, s.home, false);
  else if (r < pH + pA + 0.020) {
    const side = Math.random() < 0.5 ? s.home : s.away;
    const cand = side.xi.filter(p => !p.off && p.pos !== "POR");
    if (cand.length) {
      const p = cand[ri(0, cand.length - 1)];
      if (Math.random() < 0.06) { // roja directa
        p.off = true; p.red = true;
        s.feed.push({ min: s.min, txt: `🟥 ¡ROJA DIRECTA a ${p.name} (${side.team.name})! Se queda con uno menos`, type: "card" });
      } else {
        p.yellow++;
        if (p.yellow >= 2) { p.off = true; p.red = true; s.feed.push({ min: s.min, txt: `🟥 ¡Expulsado ${p.name} (${side.team.name}) por doble amarilla!`, type: "card" }); }
        else s.feed.push({ min: s.min, txt: `🟨 Amarilla para ${p.name} (${side.team.name})`, type: "card" });
      }
    }
  } else if (r < pH + pA + 0.027 && Math.random() < 0.45) {
    const side = Math.random() < 0.5 ? s.home : s.away;
    const cand = side.xi.filter(p => !p.off);
    const p = cand[ri(0, cand.length - 1)];
    if (Math.random() < 0.4) { // lesión de verdad: fuera del partido y arrastra baja
      p.off = true; p.injured = true; p.injWeeks = ri(1, 3);
      s.feed.push({ min: s.min, txt: `🚑 ${p.name} (${side.team.name}) cae lesionado y no puede continuar. Baja ${p.injWeeks} partido(s)`, type: "card" });
    } else {
      p.energy = Math.max(5, p.energy - 35);
      s.feed.push({ min: s.min, txt: `🤕 ${p.name} (${side.team.name}) se duele tras un choque. Está tocado`, type: "card" });
    }
  }

  s.mom += (50 - s.mom) * 0.02;

  if (s.phase === "1T" && s.min >= 45) { s.phase = "DESCANSO"; s.feed.push({ min: 45, txt: "⏸ Descanso. Momento de ajustar.", type: "info" }); }
  else if (s.phase === "2T" && s.min >= 90) {
    if (s.ko && s.ga === s.gb) { s.phase = "PRORROGA_AVISO"; s.feed.push({ min: 90, txt: "⏱ Empate al 90'. ¡Nos vamos a la prórroga!", type: "info" }); }
    else { s.phase = "FINAL"; s.finished = true; s.feed.push({ min: 90, txt: "🏁 ¡Final del partido!", type: "info" }); }
  }
  else if (s.phase === "PR1" && s.min >= 105) { s.phase = "PR_DESCANSO"; s.feed.push({ min: 105, txt: "⏸ Fin de la primera parte de la prórroga.", type: "info" }); }
  else if (s.phase === "PR2" && s.min >= 120) {
    if (s.ga === s.gb) { s.phase = "PENALTIS"; s.feed.push({ min: 120, txt: "😱 ¡Empate al 120'! Tanda de penaltis...", type: "info" }); }
    else { s.phase = "FINAL"; s.finished = true; s.feed.push({ min: 120, txt: "🏁 ¡Final de la prórroga!", type: "info" }); }
  }
  return s;
}

function aiSub(side, s) {
  const bench = side.bench.filter(p => !p.used && !p.off);
  const onField = side.xi.filter(p => !p.off && p.pos !== "POR").sort((a, b) => a.energy - b.energy);
  if (!bench.length || !onField.length || side.subsLeft <= 0) return;
  const out = onField[0];
  const sub = bench.find(p => p.pos === out.pos) || bench[0];
  if (!sub) return;
  const idx = side.xi.indexOf(out);
  sub.used = true;
  side.xi[idx] = { ...sub };
  side.bench = side.bench.filter(p => p !== sub);
  side.subsLeft--;
  s.feed.push({ min: s.min, txt: `🔁 Cambio en ${side.team.name}: entra ${sub.name} por ${out.name}`, type: "info" });
}

function simPenalties(homeR, awayR) {
  const seq = { h: [], a: [] };
  const pH = 0.76 + (homeR - awayR) * 0.004, pA = 0.76 - (homeR - awayR) * 0.004;
  let sh = 0, sa = 0, i = 0;
  while (true) {
    const hKick = Math.random() < pH; seq.h.push(hKick); if (hKick) sh++;
    const aKick = Math.random() < pA; seq.a.push(aKick); if (aKick) sa++;
    i++;
    if (i >= 5 && sh !== sa) break;
    if (i >= 11) { if (sh === sa) { sh++; seq.h.push(true); seq.a.push(false); } break; }
  }
  return { seq, sh, sa };
}

// ---------- Grupos y cuadro ----------
function tableOf(group, results) {
  const ids = TEAMS.filter(t => t.g === group).map(t => t.id);
  const rows = Object.fromEntries(ids.map(id => [id, { id, pj: 0, pts: 0, gf: 0, gc: 0 }]));
  results.filter(r => r.g === group && r.played).forEach(r => {
    const A = rows[r.a], B = rows[r.b];
    A.pj++; B.pj++; A.gf += r.ga; A.gc += r.gb; B.gf += r.gb; B.gc += r.ga;
    if (r.ga > r.gb) A.pts += 3; else if (r.ga < r.gb) B.pts += 3; else { A.pts++; B.pts++; }
  });
  return Object.values(rows).sort((x, y) => y.pts - x.pts || (y.gf - y.gc) - (x.gf - x.gc) || y.gf - x.gf || T[y.id].r - T[x.id].r);
}

function buildFixtures() {
  const fx = [];
  for (const g of GROUPS) {
    const [t1, t2, t3, t4] = TEAMS.filter(t => t.g === g).map(t => t.id);
    fx.push({ g, md: 1, a: t1, b: t2 }, { g, md: 1, a: t3, b: t4 });
    fx.push({ g, md: 2, a: t1, b: t3 }, { g, md: 2, a: t4, b: t2 });
    fx.push({ g, md: 3, a: t4, b: t1 }, { g, md: 3, a: t2, b: t3 });
  }
  return fx.map((f, i) => ({ ...f, id: i, ga: 0, gb: 0, played: false }));
}

function qualify(results) {
  const firsts = [], seconds = [], thirds = [];
  for (const g of GROUPS) {
    const tb = tableOf(g, results);
    firsts.push(tb[0]); seconds.push(tb[1]); thirds.push(tb[2]);
  }
  const sortRows = arr => [...arr].sort((x, y) => y.pts - x.pts || (y.gf - y.gc) - (x.gf - x.gc) || y.gf - x.gf);
  const bestThirds = sortRows(thirds).slice(0, 8);
  const seeds = [...sortRows(firsts), ...sortRows(seconds), ...bestThirds].map(r => r.id);
  const matches = [];
  for (let i = 0; i < 16; i++) matches.push({ a: seeds[i], b: seeds[31 - i] });
  for (let i = 0; i < matches.length; i++) {
    if (T[matches[i].a].g === T[matches[i].b].g) {
      const j = (i + 1) % matches.length;
      [matches[i].b, matches[j].b] = [matches[j].b, matches[i].b];
    }
  }
  return { matches, bestThirds: bestThirds.map(r => r.id) };
}

const ROUND_NAMES = { 32: "Dieciseisavos", 16: "Octavos", 8: "Cuartos", 4: "Semifinal", 2: "GRAN FINAL" };

function koQuick(aId, bId) {
  let { ga, gb } = quickSim(aId, bId);
  let pens = null;
  if (ga === gb) {
    const et = quickSim(aId, bId); ga += Math.min(1, et.ga); gb += Math.min(1, et.gb);
    if (ga === gb) pens = simPenalties(T[aId].r, T[bId].r);
  }
  return { ga, gb, pens };
}

// ============================================================
//  COMPONENTE PRINCIPAL
// ============================================================
const BUDGET = 135;
const SQUAD_SIZE = 26;
// cuotas tipo convocatoria real: 3 porteros fijos y rangos por línea
const DRAFT_RULES = { POR: [3, 3], DEF: [6, 10], MED: [6, 10], DEL: [4, 8] };

export default function Mundial26() {
  const [phase, setPhase] = useState("mode");
  const [gameMode, setGameMode] = useState(null); // 'classic' | 'fantasy'
  const [myId, setMyId] = useState(null);
  const [results, setResults] = useState(buildFixtures);
  const [md, setMd] = useState(1);
  const [mySquad, setMySquad] = useState(null);
  const [formation, setFormation] = useState("4-3-3");
  const [lineup, setLineup] = useState([]); // nombres de titulares fijados por el usuario
  const [tactics, setTactics] = useState({ mentality: "equilibrada", pressing: "baja" });
  const [match, setMatch] = useState(null);
  const [running, setRunning] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [ko, setKo] = useState(null);
  const [champion, setChampion] = useState(null);
  const [eliminated, setEliminated] = useState(false);
  const [draftPicks, setDraftPicks] = useState([]);
  const feedRef = useRef(null);

  const myTeam = myId ? T[myId] : null;

  useEffect(() => {
    if (!running || !match || match.finished) return;
    const iv = setInterval(() => {
      setMatch(prev => (!prev || prev.finished) ? prev : stepMinute(prev));
    }, speed === 1 ? 320 : speed === 2 ? 150 : 60);
    return () => clearInterval(iv);
  }, [running, speed, match?.finished]);

  useEffect(() => {
    if (match && ["DESCANSO", "PRORROGA_AVISO", "PR_DESCANSO", "PENALTIS", "FINAL"].includes(match.phase)) setRunning(false);
  }, [match?.phase]);

  useEffect(() => {
    if (feedRef.current) feedRef.current.scrollTop = 0;
  }, [match?.feed?.length]);

  function startClassic(id) {
    setMyId(id);
    setMySquad(realSquad(id));
    setPhase("hub");
  }

  function startFantasy(replaceId) {
    const squad = draftPicks.map(p => ({ name: p.name, pos: p.pos, r: p.r, price: p.price, energy: 100, yellow: 0, off: false }));
    const xi = pickXI(squad, "4-3-3");
    const teamR = Math.round(xi.reduce((s, p) => s + p.r, 0) / xi.length);
    T[replaceId] = { ...T[replaceId], name: "Fantasy FC", flag: "🌟", r: teamR, host: false, fantasy: true };
    setMyId(replaceId);
    setMySquad(squad);
    setPhase("hub");
  }

  function fullRestart() {
    T = makeT();
    setPhase("mode"); setGameMode(null); setMyId(null); setMySquad(null);
    setResults(buildFixtures()); setMd(1); setKo(null); setChampion(null);
    setEliminated(false); setMatch(null); setDraftPicks([]);
    setTactics({ mentality: "equilibrada", pressing: "baja" }); setFormation("4-3-3"); setLineup([]);
  }

  function myFixture() {
    return results.find(r => r.md === md && !r.played && (r.a === myId || r.b === myId));
  }

  function buildSide(teamId, squad, isMine) {
    // los sancionados o lesionados de mi equipo no están disponibles este partido
    const avail = isMine ? squad.filter(p => !(p.suspend > 0) && !(p.injWeeks > 0)) : squad;
    const sq = avail.map(p => ({ ...p, yellow: 0, off: false, used: false, red: false, injured: false }));
    const xi = pickXI(sq, isMine ? formation : "4-3-3", isMine ? lineup : null);
    const bench = sq.filter(p => !xi.includes(p));
    return { team: T[teamId], xi, bench, tactics: isMine ? { ...tactics } : { mentality: "equilibrada", pressing: "baja" }, subsLeft: 5, ai: !isMine, formation: isMine ? formation : "4-3-3" };
  }

  function kickoff(isKo, fixture) {
    const opponentId = fixture.a === myId ? fixture.b : fixture.a;
    const oppSquad = realSquad(opponentId);
    const iAmHome = fixture.a === myId;
    const home = iAmHome ? buildSide(myId, mySquad, true) : buildSide(opponentId, oppSquad, false);
    const away = iAmHome ? buildSide(opponentId, oppSquad, false) : buildSide(myId, mySquad, true);
    const m = newLiveMatch(home, away, isKo);
    m.fixtureId = fixture.id ?? null;
    m.koIndex = fixture.koIndex ?? null;
    m.iAmHome = iAmHome;
    setMatch(m);
    setPhase("match");
    setRunning(true);
  }

  function resumeMatch() {
    setMatch(prev => {
      const s = { ...prev };
      if (s.phase === "DESCANSO") { s.phase = "2T"; s.feed = [...s.feed, { min: 45, txt: "▶ Arranca la segunda parte", type: "info" }]; }
      else if (s.phase === "PRORROGA_AVISO") { s.phase = "PR1"; s.feed = [...s.feed, { min: 90, txt: "▶ Comienza la prórroga", type: "info" }]; }
      else if (s.phase === "PR_DESCANSO") { s.phase = "PR2"; s.feed = [...s.feed, { min: 105, txt: "▶ Segunda parte de la prórroga", type: "info" }]; }
      return s;
    });
    setRunning(true);
  }

  function shootPenalties() {
    setMatch(prev => {
      const myR = sidePower(prev.home).atk;
      const opR = sidePower(prev.away).atk;
      const p = simPenalties(myR, opR);
      return { ...prev, pens: p, phase: "FINAL", finished: true, feed: [...prev.feed, { min: 120, txt: `🥅 Penaltis: ${p.sh}-${p.sa}. ${p.sh > p.sa ? prev.home.team.name : prev.away.team.name} avanza`, type: "goal" }] };
    });
  }

  function finishMatch() {
    const m = match;
    const mySide = m.iAmHome ? m.home : m.away;
    // recopilar lo ocurrido a MIS jugadores en este partido (titulares + los que entraron)
    const played = [...mySide.xi, ...mySide.bench.filter(p => p.used)];
    const ev = {};
    played.forEach(p => { ev[p.name] = { yellow: p.yellow || 0, red: !!p.red, injured: !!p.injured, injWeeks: p.injWeeks || 0 }; });

    setMySquad(prev => prev.map(p => {
      const e = ev[p.name];
      let suspend = Math.max(0, (p.suspend || 0) - 1); // descuenta sanción que ya cumplió este partido
      let yellowAcc = p.yellowAcc || 0;
      let injWeeks = Math.max(0, (p.injWeeks || 0) - 1);
      let note = "";
      if (e) {
        if (e.red) { suspend = Math.max(suspend, 1); yellowAcc = 0; note = "expulsado"; }
        else if (e.yellow >= 1) {
          yellowAcc += 1;
          if (yellowAcc >= 2) { suspend = Math.max(suspend, 1); yellowAcc = 0; note = "ciclo de amarillas"; } // 2 amarillas en partidos distintos
        }
        if (e.injured) { injWeeks = Math.max(injWeeks, e.injWeeks); note = "lesión"; }
      }
      return { ...p, energy: 100, yellow: 0, off: false, red: false, injured: injWeeks > 0, injWeeks, suspend, yellowAcc, susp: suspend > 0 || injWeeks > 0, suspNote: note || p.suspNote };
    }));

    if (!m.ko) {
      setResults(prev => prev.map(r => {
        if (r.id === m.fixtureId) return { ...r, ga: m.ga, gb: m.gb, played: true };
        if (r.md === md && !r.played) { const q = quickSim(r.a, r.b); return { ...r, ga: q.ga, gb: q.gb, played: true }; }
        return r;
      }));
      setPhase("postmatch");
    } else {
      setKo(prev => {
        const matches = prev.matches.map((km, i) => {
          if (i === m.koIndex) return { ...km, ga: m.ga, gb: m.gb, pens: m.pens, played: true };
          if (!km.played) { const q = koQuick(km.a, km.b); return { ...km, ...q, played: true }; }
          return km;
        });
        return { ...prev, matches };
      });
      setPhase("postmatch");
    }
    setMatch(m);
  }

  function nextAfterGroupMatch() {
    if (md < 3) { setMd(md + 1); setPhase("hub"); }
    else setPhase("groupsEnd");
  }

  function enterKnockout() {
    const q = qualify(results);
    const inIt = q.matches.some(mm => mm.a === myId || mm.b === myId);
    const matches = q.matches.map(mm => ({ ...mm, ga: 0, gb: 0, pens: null, played: false }));
    setKo({ round: 32, matches, history: [] });
    if (!inIt) { setEliminated(true); setPhase("eliminatedView"); }
    else setPhase("koHub");
  }

  function winnerOf(km) {
    if (km.ga > km.gb) return km.a;
    if (km.gb > km.ga) return km.b;
    return km.pens && km.pens.sh > km.pens.sa ? km.a : km.b;
  }

  function advanceRound() {
    const winners = ko.matches.map(winnerOf);
    const history = [...ko.history, { round: ko.round, matches: ko.matches }];
    if (winners.length === 1) {
      setKo({ ...ko, history });
      setChampion(winners[0]);
      setPhase("champion");
      return;
    }
    const matches = [];
    for (let i = 0; i < winners.length; i += 2) matches.push({ a: winners[i], b: winners[i + 1], ga: 0, gb: 0, pens: null, played: false });
    setKo({ round: ko.round / 2, matches, history });
    if (!winners.includes(myId)) { setEliminated(true); setPhase("eliminatedView"); }
    else setPhase("koHub");
  }

  function simRestOfTournament() {
    let cur = ko;
    if (!cur) { const q = qualify(results); cur = { round: 32, matches: q.matches.map(mm => ({ ...mm, ga: 0, gb: 0, pens: null, played: false })), history: [] }; }
    let { round, matches, history } = cur;
    while (true) {
      matches = matches.map(km => km.played ? km : { ...km, ...koQuick(km.a, km.b), played: true });
      history = [...history, { round, matches }];
      const winners = matches.map(winnerOf);
      if (winners.length === 1) { setKo({ round, matches, history }); setChampion(winners[0]); setPhase("champion"); return; }
      round = round / 2;
      const w = winners;
      matches = [];
      for (let i = 0; i < w.length; i += 2) matches.push({ a: w[i], b: w[i + 1], ga: 0, gb: 0, pens: null, played: false });
    }
  }

  const [subOut, setSubOut] = useState(null);
  function doSub(benchP) {
    if (!subOut) return;
    setMatch(prev => {
      const s = { ...prev };
      const side = s.iAmHome ? { ...s.home } : { ...s.away };
      if (side.subsLeft <= 0) return prev;
      const xi = side.xi.map(p => ({ ...p }));
      const idx = xi.findIndex(p => p.name === subOut.name);
      if (idx < 0) return prev;
      const entering = { ...benchP, used: true };
      xi[idx] = entering;
      side.xi = xi;
      side.bench = side.bench.filter(p => p.name !== benchP.name);
      side.subsLeft--;
      const feed = [...s.feed, { min: s.min, txt: `🔁 Cambio: entra ${entering.name} por ${subOut.name}`, type: "info" }];
      if (s.iAmHome) s.home = side; else s.away = side;
      return { ...s, feed };
    });
    setSubOut(null);
  }

  function setLiveTactic(key, val) {
    setMatch(prev => {
      const s = { ...prev };
      const side = s.iAmHome ? { ...s.home } : { ...s.away };
      side.tactics = { ...side.tactics, [key]: val };
      if (s.iAmHome) s.home = side; else s.away = side;
      return s;
    });
  }

  return (
    <div className="app">
      <style>{CSS}</style>
      <header className="top">
        <div className="brand">
          <span className="ball">⚽</span>
          <div>
            <div className="title">MUNDIAL 26</div>
            <div className="sub">EL BANQUILLO · CONVOCATORIAS REALES</div>
          </div>
        </div>
        {myTeam && !["mode", "select", "draft", "replace"].includes(phase) && (
          <div className="myteam">{myTeam.flag} <b>{myTeam.name}</b><span className="rtag">{myTeam.r}</span></div>
        )}
      </header>

      {phase === "mode" && (
        <ModeSelect onClassic={() => { setGameMode("classic"); setPhase("select"); }}
          onFantasy={() => { setGameMode("fantasy"); setPhase("draft"); }} />
      )}

      {phase === "select" && <SelectScreen onPick={startClassic} />}

      {phase === "draft" && (
        <DraftScreen picks={draftPicks} setPicks={setDraftPicks} onDone={() => setPhase("replace")} />
      )}

      {phase === "replace" && (
        <ReplaceScreen picks={draftPicks} onPick={startFantasy} />
      )}

      {phase === "hub" && myTeam && (
        <HubScreen myId={myId} md={md} results={results} fixture={myFixture()}
          mySquad={mySquad} formation={formation} setFormation={setFormation}
          lineup={lineup} setLineup={setLineup}
          tactics={tactics} setTactics={setTactics}
          onPlay={() => kickoff(false, myFixture())} />
      )}

      {phase === "match" && match && (
        <MatchScreen match={match} myId={myId} running={running}
          onPauseToggle={() => setRunning(r => !r)}
          speed={speed} setSpeed={setSpeed}
          onResume={resumeMatch} onPens={shootPenalties} onFinish={finishMatch}
          subOut={subOut} setSubOut={setSubOut} doSub={doSub}
          setLiveTactic={setLiveTactic} feedRef={feedRef} />
      )}

      {phase === "postmatch" && match && (
        <PostMatch match={match} myId={myId} md={md} results={results} ko={ko}
          onNext={() => match.ko ? advanceRound() : nextAfterGroupMatch()} />
      )}

      {phase === "groupsEnd" && (
        <GroupsEnd myId={myId} results={results} onContinue={enterKnockout} />
      )}

      {phase === "koHub" && ko && (
        <KoHub ko={ko} myId={myId}
          onPlay={() => {
            const idx = ko.matches.findIndex(mm => (mm.a === myId || mm.b === myId) && !mm.played);
            kickoff(true, { ...ko.matches[idx], koIndex: idx });
          }} />
      )}

      {phase === "eliminatedView" && (
        <Eliminated myTeam={myTeam} onSim={simRestOfTournament} />
      )}

      {phase === "champion" && champion && (
        <Champion champ={T[champion]} mine={champion === myId} ko={ko} onRestart={fullRestart} />
      )}
    </div>
  );
}

// ---------- Pantallas ----------
function ModeSelect({ onClassic, onFantasy }) {
  return (
    <div className="screen">
      <div className="hero">
        <div className="hero-kick">11 JUN — 19 JUL · 48 SELECCIONES · 1.247 CONVOCADOS REALES</div>
        <h1>ELIGE TU<br />MUNDIAL</h1>
      </div>
      <button className="modecard" onClick={onClassic}>
        <div className="mc-icon">🎙</div>
        <div className="mc-title">MODO SELECCIÓN</div>
        <div className="mc-desc">Coge el banquillo de una de las 48 selecciones con su convocatoria oficial. Alineación, táctica y decisiones en vivo.</div>
      </button>
      <button className="modecard gold" onClick={onFantasy}>
        <div className="mc-icon">🌟</div>
        <div className="mc-title">MODO FANTASY</div>
        <div className="mc-desc">Drafta tu convocatoria de 26 con {BUDGET}M de presupuesto entre los 1.247 jugadores del Mundial... y métete en el torneo a competir contra las selecciones reales.</div>
      </button>
    </div>
  );
}

function SelectScreen({ onPick }) {
  return (
    <div className="screen">
      <div className="hero">
        <div className="hero-kick">CONVOCATORIAS OFICIALES · 2 JUN 2026</div>
        <h1>ELIGE TU<br />BANQUILLO</h1>
      </div>
      <div className="groups-grid">
        {GROUPS.map(g => (
          <div key={g} className="gcard">
            <div className="gletter">GRUPO {g}</div>
            {TEAMS.filter(t => t.g === g).map(t => (
              <button key={t.id} className="teambtn" onClick={() => onPick(t.id)}>
                <span className="tflag">{t.flag}</span>
                <span className="tname">{t.name}</span>
                <span className="trating">{t.r}</span>
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function autoCompleteDraft(current) {
  const byPos = { POR: [], DEF: [], MED: [], DEL: [] };
  ALL_PLAYERS.forEach(p => byPos[p.pos].push(p));
  Object.values(byPos).forEach(a => a.sort((x, y) => y.r - x.r)); // mejor rating primero

  let best = null;
  // varios intentos aleatorizados; nos quedamos con el de mayor rating total que sea legal
  for (let attempt = 0; attempt < 40; attempt++) {
    const picks = [...current];
    const counts = { POR: 0, DEF: 0, MED: 0, DEL: 0 };
    picks.forEach(p => counts[p.pos]++);
    const has = new Set(picks.map(p => p.team + "|" + p.name));
    let spent = picks.reduce((s, p) => s + p.price, 0);
    let ok = true;

    // FASE 1 — esqueleto legal: cubrir mínimos con los jugadores MÁS BARATOS disponibles
    const target = { POR: DRAFT_RULES.POR[0], DEF: DRAFT_RULES.DEF[0], MED: DRAFT_RULES.MED[0], DEL: DRAFT_RULES.DEL[0] };
    for (const pos of ["POR", "DEF", "MED", "DEL"]) {
      const cheap = [...byPos[pos]].sort((a, b) => a.price - b.price);
      let ci = 0;
      while (counts[pos] < target[pos]) {
        while (ci < cheap.length && has.has(cheap[ci].team + "|" + cheap[ci].name)) ci++;
        if (ci >= cheap.length) { ok = false; break; }
        const p = cheap[ci++];
        picks.push(p); counts[pos]++; spent += p.price; has.add(p.team + "|" + p.name);
      }
      if (!ok) break;
    }
    if (!ok || spent > BUDGET + 0.01) continue; // esqueleto inviable con este presupuesto

    // FASE 2 — rellenar hasta 26 priorizando rating, con candidato aleatorio del top-N que aún quepa
    while (picks.length < SQUAD_SIZE) {
      const slotsAfter = SQUAD_SIZE - picks.length - 1;
      const minRest = 4.0 * slotsAfter; // cada plaza extra cuesta al menos 3.5-4M
      const cand = ALL_PLAYERS.filter(p =>
        counts[p.pos] < DRAFT_RULES[p.pos][1] &&
        !has.has(p.team + "|" + p.name) &&
        spent + p.price + minRest <= BUDGET + 0.01
      );
      if (!cand.length) break;
      cand.sort((a, b) => b.r - a.r || a.price - b.price);
      const p = cand[Math.floor(Math.random() * Math.min(5, cand.length))];
      picks.push(p); counts[p.pos]++; spent += p.price; has.add(p.team + "|" + p.name);
    }
    // legalidad final
    const legal = picks.length === SQUAD_SIZE && spent <= BUDGET + 0.01 &&
      Object.entries(DRAFT_RULES).every(([k, [mn, mx]]) => counts[k] >= mn && counts[k] <= mx);
    if (legal) {
      const totR = picks.reduce((s, p) => s + p.r, 0);
      if (!best || totR > best.totR) best = { picks, totR };
    }
  }
  return best ? best.picks : current; // si nada fue legal (p.ej. preselección ya pasada de presupuesto), no rompe nada
}

function DraftScreen({ picks, setPicks, onDone }) {
  const [tab, setTab] = useState("DEL");
  const [q, setQ] = useState("");
  const [warn, setWarn] = useState("");
  const spent = picks.reduce((s, p) => s + p.price, 0);
  const left = Math.round((BUDGET - spent) * 10) / 10;
  const counts = { POR: 0, DEF: 0, MED: 0, DEL: 0 };
  picks.forEach(p => counts[p.pos]++);
  const complete = picks.length === SQUAD_SIZE && left >= 0 &&
    Object.entries(DRAFT_RULES).every(([k, [min, max]]) => counts[k] >= min && counts[k] <= max);

  const pool = useMemo(() => {
    const qq = q.toLowerCase();
    return ALL_PLAYERS
      .filter(p => p.pos === tab)
      .filter(p => !qq || p.name.toLowerCase().includes(qq) || T[p.team].name.toLowerCase().includes(qq))
      .sort((a, b) => b.price - a.price)
      .slice(0, 80);
  }, [tab, q]);

  const isPicked = p => picks.some(x => x.name === p.name && x.team === p.team);
  const toggle = p => {
    if (isPicked(p)) setPicks(picks.filter(x => !(x.name === p.name && x.team === p.team)));
    else {
      if (picks.length >= SQUAD_SIZE) return;
      if (counts[p.pos] >= DRAFT_RULES[p.pos][1]) return;
      if (spent + p.price > BUDGET) return;
      setPicks([...picks, p]);
    }
  };

  return (
    <div className="screen">
      <div className="panel draftbar">
        <div className="db-left">
          <div className="db-budget">{left.toFixed(1)}M</div>
          <div className="db-sub">restantes de {BUDGET}M</div>
        </div>
        <div className="db-needs">
          <span className={"need" + (picks.length === SQUAD_SIZE ? " full" : "")}>TOTAL {picks.length}/{SQUAD_SIZE}</span>
          {Object.entries(DRAFT_RULES).map(([k, [min, max]]) => (
            <span key={k} className={"need" + (counts[k] >= min && counts[k] <= max ? " full" : "")}>{k} {counts[k]} (mín {min})</span>
          ))}
        </div>
      </div>

      <div className="chips tabs">
        {["POR", "DEF", "MED", "DEL"].map(p => (
          <button key={p} className={"chip" + (tab === p ? " on" : "")} onClick={() => setTab(p)}>{p}</button>
        ))}
      </div>
      <input className="search" placeholder="Buscar jugador o selección..." value={q} onChange={e => setQ(e.target.value)} />

      <div className="pool">
        {pool.map(p => (
          <div key={p.team + p.name} className={"player tap" + (isPicked(p) ? " selected" : "")} onClick={() => toggle(p)}>
            <span className="tflag">{T[p.team].flag}</span>
            <span className="pname">{p.name}</span>
            <span className="pr">{p.r}</span>
            <span className="price">{p.price.toFixed(1)}M</span>
          </div>
        ))}
      </div>

      {picks.length > 0 && (
        <div className="panel">
          <div className="panel-h">TU CONVOCATORIA ({picks.length}/{SQUAD_SIZE})</div>
          <div className="xi">
            {["POR", "DEF", "MED", "DEL"].flatMap(pos => picks.filter(p => p.pos === pos)).map(p => (
              <div key={p.team + p.name} className="player tap" onClick={() => toggle(p)}>
                <span className={"pos " + p.pos}>{p.pos}</span>
                <span className="pname">{T[p.team].flag} {p.name}</span>
                <span className="pr">{p.r}</span>
                <span className="price">{p.price.toFixed(1)}M</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="controls">
        <button className="ctl main" onClick={() => {
          const r = autoCompleteDraft(picks);
          if (r.length < SQUAD_SIZE) { setWarn("Con los fichados no caben 26 dentro del presupuesto. Quita alguna estrella y reintenta."); setTimeout(() => setWarn(""), 4000); }
          else { setWarn(""); setPicks(r); }
        }}>✨ AUTOCOMPLETAR</button>
        {picks.length > 0 && <button className="ctl" onClick={() => { setPicks([]); setWarn(""); }}>🗑 VACIAR</button>}
      </div>
      {warn && <div className="warnbox">⚠ {warn}</div>}

      <button className="big-cta" disabled={!complete} style={{ opacity: complete ? 1 : 0.4 }} onClick={onDone}>
        {complete ? "CONVOCATORIA CERRADA →" : `COMPLETA LOS ${SQUAD_SIZE} CONVOCADOS (3 POR · mín 6 DEF · 6 MED · 4 DEL)`}
      </button>
    </div>
  );
}

function ReplaceScreen({ picks, onPick }) {
  const xi = pickXI(picks.map(p => ({ ...p, off: false })), "4-3-3");
  const teamR = Math.round(xi.reduce((s, p) => s + p.r, 0) / xi.length);
  return (
    <div className="screen">
      <div className="hero">
        <div className="hero-kick">TU FANTASY FC · NIVEL {teamR}</div>
        <h1>OCUPA UNA<br />PLAZA</h1>
        <p className="hero-sub">Tu equipo sustituye a una selección en el torneo: hereda su grupo y su calendario. ¿A quién mandas a casa?</p>
      </div>
      <div className="groups-grid">
        {GROUPS.map(g => (
          <div key={g} className="gcard">
            <div className="gletter">GRUPO {g}</div>
            {TEAMS.filter(t => t.g === g).map(t => (
              <button key={t.id} className="teambtn" onClick={() => onPick(t.id)}>
                <span className="tflag">{t.flag}</span>
                <span className="tname">{t.name}</span>
                <span className="trating">{t.r}</span>
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function MiniTable({ group, results, myId }) {
  const tb = tableOf(group, results);
  return (
    <table className="table">
      <thead><tr><th></th><th className="left">Equipo</th><th>PJ</th><th>DG</th><th>PTS</th></tr></thead>
      <tbody>
        {tb.map((r, i) => (
          <tr key={r.id} className={(r.id === myId ? "me " : "") + (i < 2 ? "qual" : i === 2 ? "third" : "")}>
            <td>{i + 1}</td>
            <td className="left">{T[r.id].flag} {T[r.id].name}</td>
            <td>{r.pj}</td><td>{r.gf - r.gc > 0 ? "+" : ""}{r.gf - r.gc}</td><td><b>{r.pts}</b></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function HubScreen({ myId, md, results, fixture, mySquad, formation, setFormation, lineup, setLineup, tactics, setTactics, onPlay }) {
  const me = T[myId];
  const opp = fixture ? T[fixture.a === myId ? fixture.b : fixture.a] : null;
  const available = mySquad.filter(p => !(p.suspend > 0) && !(p.injWeeks > 0));
  const out = mySquad.filter(p => p.suspend > 0 || p.injWeeks > 0);
  const xi = pickXI(available, formation, lineup);
  const xiNames = new Set(xi.map(p => p.name));
  const bench = available.filter(p => !xiNames.has(p.name));
  const [sel, setSel] = useState(null); // titular seleccionado para cambiar

  // al cambiar de formación, el once fijado puede quedar inconsistente: limpiamos selección
  const onFormation = f => { setFormation(f); setSel(null); };

  const swap = benchPlayer => {
    if (!sel) return;
    // nuevo lineup = XI actual quitando el saliente y metiendo el entrante (por nombre)
    const next = xi.filter(p => p.name !== sel.name).map(p => p.name);
    next.push(benchPlayer.name);
    setLineup(next);
    setSel(null);
  };

  return (
    <div className="screen">
      <div className="panel">
        <div className="panel-h">JORNADA {md} DE 3 · GRUPO {me.g}</div>
        <MiniTable group={me.g} results={results} myId={myId} />
        <div className="legend">Verde: clasificación directa · Ámbar: posible mejor tercero</div>
      </div>

      {out.length > 0 && (
        <div className="panel" style={{ borderColor: "var(--bad)" }}>
          <div className="panel-h" style={{ color: "var(--bad)" }}>🚑 BAJAS PARA ESTE PARTIDO</div>
          {out.map(p => (
            <div key={p.name} className="player">
              <span className={"pos " + p.pos}>{p.pos}</span>
              <span className="pname">{p.name}</span>
              <span className="susp">{p.injWeeks > 0 ? `LESIÓN · ${p.injWeeks} part.` : "SANCIONADO"}</span>
            </div>
          ))}
        </div>
      )}

      {opp && (
        <div className="panel next">
          <div className="panel-h">PRÓXIMO PARTIDO</div>
          <div className="versus">
            <div className="vteam">{me.flag}<span>{me.name}</span></div>
            <div className="vs">VS</div>
            <div className="vteam">{opp.flag}<span>{opp.name}</span></div>
          </div>
          <div className="oppnote">Nivel del rival: <b>{opp.r}</b> {opp.r > me.r + 4 ? "· Favorito claro. Toca sufrir." : opp.r < me.r - 4 ? "· Partido para dominar." : "· Duelo igualado."}</div>
        </div>
      )}

      <div className="panel">
        <div className="panel-h">PIZARRA</div>
        <div className="tactrow">
          <div className="tlabel">Formación</div>
          <div className="chips">{Object.keys(FORMATIONS).map(f => (
            <button key={f} className={"chip" + (formation === f ? " on" : "")} onClick={() => onFormation(f)}>{f}</button>
          ))}</div>
        </div>
        <div className="tactrow">
          <div className="tlabel">Mentalidad</div>
          <div className="chips">{["defensiva", "equilibrada", "ofensiva"].map(m => (
            <button key={m} className={"chip" + (tactics.mentality === m ? " on" : "")} onClick={() => setTactics(t => ({ ...t, mentality: m }))}>{m}</button>
          ))}</div>
        </div>
        <div className="tactrow">
          <div className="tlabel">Presión</div>
          <div className="chips">{["baja", "alta"].map(p => (
            <button key={p} className={"chip" + (tactics.pressing === p ? " on" : "")} onClick={() => setTactics(t => ({ ...t, pressing: p }))}>{p}</button>
          ))}</div>
        </div>
        <div className="hint">Presión alta genera más ocasiones... y más fatiga. La mentalidad la puedes cambiar también en vivo.</div>
      </div>

      <div className="panel">
        <div className="panel-h">ONCE INICIAL ({formation})
          {lineup.length > 0 && <button className="miniclear" onClick={() => { setLineup([]); setSel(null); }}>↺ auto</button>}
        </div>
        <Pitch xi={xi} formation={formation} onTapPlayer={p => setSel(sel?.name === p.name ? null : p)} selectedName={sel?.name} />
        <div className="subnote">{sel ? `Sale ${sel.name} (${sel.pos}) → elige un suplente de su posición` : "Toca un titular en el campo para cambiarlo por un suplente"}</div>
        <div className="panel-h small">BANQUILLO ({bench.length})</div>
        <div className="xi">
          {[...bench].sort((a, b) => (sel && a.pos === sel.pos ? -1 : 0) - (sel && b.pos === sel.pos ? -1 : 0) || b.r - a.r).slice(0, 16).map(p => {
            const eligible = sel && p.pos === sel.pos;
            return (
              <div key={p.name} className={"player" + (eligible ? " tap" : sel ? " dim" : "")}
                onClick={() => eligible && swap(p)}>
                <span className={"pos " + p.pos}>{p.pos}</span>
                <span className="pname">{p.name}</span>
                <span className="pr">{p.r}</span>
              </div>
            );
          })}
        </div>
      </div>

      <button className="big-cta" onClick={onPlay}>🎙 SALIR AL CÉSPED</button>
    </div>
  );
}

// ---------- Campograma: coloca el XI según la formación ----------
const PITCH_ROWS = {
  "4-3-3": [["POR", 1], ["DEF", 4], ["MED", 3], ["DEL", 3]],
  "4-4-2": [["POR", 1], ["DEF", 4], ["MED", 4], ["DEL", 2]],
  "3-5-2": [["POR", 1], ["DEF", 3], ["MED", 5], ["DEL", 2]],
  "4-2-3-1": [["POR", 1], ["DEF", 4], ["MED", 2], ["MED", 3], ["DEL", 1]],
  "5-3-2": [["POR", 1], ["DEF", 5], ["MED", 3], ["DEL", 2]],
  "3-4-3": [["POR", 1], ["DEF", 3], ["MED", 4], ["DEL", 3]],
  "4-5-1": [["POR", 1], ["DEF", 4], ["MED", 5], ["DEL", 1]],
};
function Pitch({ xi, formation, onTapPlayer, selectedName }) {
  const rows = PITCH_ROWS[formation] || PITCH_ROWS["4-3-3"];
  // colas por posición ordenadas por rating, para repartir entre filas que comparten posición
  const queue = { POR: [], DEF: [], MED: [], DEL: [] };
  xi.forEach(p => queue[p.pos] && queue[p.pos].push(p));
  Object.values(queue).forEach(a => a.sort((x, y) => y.r - x.r));
  const idx = { POR: 0, DEF: 0, MED: 0, DEL: 0 };
  const placed = [];
  rows.forEach(([pos, n], ri) => {
    const y = 8 + ri * (84 / (rows.length - 1));
    for (let i = 0; i < n; i++) {
      const p = queue[pos][idx[pos]++];
      if (!p) continue;
      const x = n === 1 ? 50 : 12 + (i * (76 / (n - 1)));
      placed.push({ p, x, y });
    }
  });
  // jugadores extra no colocados (p.ej. relleno fuera de cuota): los apilamos en su banda
  ["POR", "DEF", "MED", "DEL"].forEach(pos => {
    while (idx[pos] < queue[pos].length) {
      const p = queue[pos][idx[pos]++];
      const ri = rows.findIndex(r => r[0] === pos);
      const y = 8 + (ri < 0 ? 2 : ri) * (84 / (rows.length - 1));
      placed.push({ p, x: 50, y: y + 5 });
    }
  });
  const short = name => {
    const parts = name.replace(/\s*\(.*\)$/, "").split(" ");
    return parts.length > 1 ? parts[parts.length - 1] : parts[0];
  };
  return (
    <div className="pitch">
      <div className="pitch-lines">
        <div className="circle" /><div className="halfline" />
        <div className="box top" /><div className="box bot" />
      </div>
      {placed.map(({ p, x, y }) => (
        <button key={p.name} className={"dot " + p.pos + (selectedName === p.name ? " sel" : "") + (p.off ? " off" : "")}
          style={{ left: x + "%", top: y + "%" }}
          onClick={() => onTapPlayer && !p.off && onTapPlayer(p)}>
          <span className="dot-r">{p.r}</span>
          <span className="dot-n">{short(p.name)}{p.yellow === 1 ? " 🟨" : ""}</span>
          {p.energy < 100 && <span className="dot-e"><i style={{ width: p.energy + "%", background: p.energy > 55 ? "var(--ok)" : p.energy > 30 ? "var(--gold)" : "var(--bad)" }} /></span>}
        </button>
      ))}
    </div>
  );
}

function Momentum({ mom, home, away }) {
  return (
    <div className="momwrap">
      <div className="momlabels"><span>{home}</span><span>DOMINIO</span><span>{away}</span></div>
      <div className="mombar"><div className="momfill" style={{ width: mom + "%" }} /></div>
    </div>
  );
}

function MatchScreen({ match, myId, running, onPauseToggle, speed, setSpeed, onResume, onPens, onFinish, subOut, setSubOut, doSub, setLiveTactic, feedRef }) {
  const m = match;
  const mySide = m.iAmHome ? m.home : m.away;
  const paused = !running && !m.finished && m.phase !== "PENALTIS";
  const atBreak = ["DESCANSO", "PRORROGA_AVISO", "PR_DESCANSO"].includes(m.phase);
  const feed = [...m.feed].reverse();
  return (
    <div className="screen">
      <div className={"scoreboard" + (m.goalFlash && m.min - m.goalFlash.min < 2 ? " flash" : "")}>
        <div className="sb-team">{m.home.team.flag}<div className="sb-name">{m.home.team.name}</div></div>
        <div className="sb-mid">
          <div className="sb-score">{m.ga}<span>–</span>{m.gb}</div>
          <div className="sb-min">{m.phase === "FINAL" ? "FINAL" : m.phase === "PENALTIS" ? "PENALTIS" : atBreak ? m.phase : m.min + "'"}</div>
        </div>
        <div className="sb-team">{m.away.team.flag}<div className="sb-name">{m.away.team.name}</div></div>
      </div>

      <Momentum mom={m.mom} home={m.home.team.id} away={m.away.team.id} />

      {m.pens && (
        <div className="panel pens">
          <div className="panel-h">TANDA DE PENALTIS</div>
          <div className="penrow"><b>{m.home.team.id}</b> {m.pens.seq.h.map((k, i) => <span key={i} className={k ? "pk ok" : "pk ko"}>{k ? "●" : "✕"}</span>)} <b className="pensc">{m.pens.sh}</b></div>
          <div className="penrow"><b>{m.away.team.id}</b> {m.pens.seq.a.map((k, i) => <span key={i} className={k ? "pk ok" : "pk ko"}>{k ? "●" : "✕"}</span>)} <b className="pensc">{m.pens.sa}</b></div>
        </div>
      )}

      <div className="controls">
        {!m.finished && m.phase !== "PENALTIS" && !atBreak && (
          <button className="ctl main" onClick={onPauseToggle}>{running ? "⏸ PAUSA TÁCTICA" : "▶ REANUDAR"}</button>
        )}
        {atBreak && <button className="ctl main" onClick={onResume}>▶ CONTINUAR</button>}
        {m.phase === "PENALTIS" && !m.pens && <button className="ctl main gold" onClick={onPens}>🥅 LANZAR PENALTIS</button>}
        {m.finished && <button className="ctl main gold" onClick={onFinish}>RUEDA DE PRENSA →</button>}
        {!m.finished && (
          <div className="speeds">{[1, 2, 4].map(s => (
            <button key={s} className={"ctl" + (speed === s ? " on" : "")} onClick={() => setSpeed(s)}>x{s}</button>
          ))}</div>
        )}
      </div>

      {paused && (
        <div className="panel live-tactics">
          <div className="panel-h">⚙ AJUSTES EN VIVO · {mySide.team.name}</div>
          <div className="tactrow">
            <div className="tlabel">Mentalidad</div>
            <div className="chips">{["defensiva", "equilibrada", "ofensiva"].map(x => (
              <button key={x} className={"chip" + (mySide.tactics.mentality === x ? " on" : "")} onClick={() => setLiveTactic("mentality", x)}>{x}</button>
            ))}</div>
          </div>
          <div className="tactrow">
            <div className="tlabel">Presión</div>
            <div className="chips">{["baja", "alta"].map(x => (
              <button key={x} className={"chip" + (mySide.tactics.pressing === x ? " on" : "")} onClick={() => setLiveTactic("pressing", x)}>{x}</button>
            ))}</div>
          </div>
          <div className="panel-h small">CAMBIOS · quedan {mySide.subsLeft}</div>
          <Pitch xi={mySide.xi} formation={mySide.formation || "4-3-3"} onTapPlayer={p => setSubOut(subOut?.name === p.name ? null : p)} selectedName={subOut?.name} />
          <div className="subnote">{subOut ? `Sale ${subOut.name} → elige quién entra abajo` : "Toca a un jugador del campo para sustituirlo"}</div>
          {subOut && mySide.subsLeft > 0 && (
            <>
              <div className="panel-h small">ELIGE SUPLENTE</div>
              <div className="xi">
                {mySide.bench.filter(p => !p.used).sort((a, b) => (a.pos === subOut.pos ? -1 : 1) - (b.pos === subOut.pos ? -1 : 1) || b.r - a.r).map(p => (
                  <div key={p.name} className={"player tap bench" + (p.pos === subOut.pos ? "" : " dim")} onClick={() => doSub(p)}>
                    <span className={"pos " + p.pos}>{p.pos}</span>
                    <span className="pname">{p.name}</span>
                    <span className="pr">{p.r}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      <div className="feed" ref={feedRef}>
        {feed.map((e, i) => (
          <div key={i} className={"fev " + e.type}>
            <span className="fmin">{e.min}'</span>
            <span>{e.txt}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PostMatch({ match, myId, md, results, ko, onNext }) {
  const m = match;
  const iWon = (m.iAmHome && (m.ga > m.gb || (m.pens && m.pens.sh > m.pens.sa))) || (!m.iAmHome && (m.gb > m.ga || (m.pens && m.pens.sa > m.pens.sh)));
  const draw = m.ga === m.gb && !m.pens;
  const myGroup = T[myId].g;
  const others = !m.ko ? results.filter(r => r.md === md && r.played && r.id !== m.fixtureId) : [];
  const koOthers = m.ko && ko ? ko.matches.filter((_, i) => i !== m.koIndex) : [];
  return (
    <div className="screen">
      <div className={"resultcard " + (draw ? "draw" : iWon ? "win" : "loss")}>
        <div className="rc-tag">{draw ? "EMPATE" : iWon ? "¡VICTORIA!" : "DERROTA"}</div>
        <div className="rc-score">{m.home.team.flag} {m.ga} – {m.gb} {m.away.team.flag}</div>
        {m.pens && <div className="rc-pens">Penaltis {m.pens.sh}–{m.pens.sa}</div>}
        <div className="rc-line">{draw ? "Punto que puede valer oro... o saber a poco." : iWon ? "El vestuario celebra. Buen trabajo desde la pizarra." : "Toca rueda de prensa difícil. A corregir."}</div>
      </div>

      {!m.ko && (
        <div className="panel">
          <div className="panel-h">ASÍ QUEDA EL GRUPO {myGroup}</div>
          <MiniTable group={myGroup} results={results} myId={myId} />
          <div className="panel-h small">OTROS RESULTADOS · JORNADA {md}</div>
          <div className="reslist">
            {others.filter(r => r.g === myGroup).concat(others.filter(r => r.g !== myGroup)).slice(0, 12).map(r => (
              <div key={r.id} className={"resrow" + (r.g === myGroup ? " hl" : "")}>
                <span className="rg">{r.g}</span>{T[r.a].flag} {T[r.a].name} <b>{r.ga}–{r.gb}</b> {T[r.b].name} {T[r.b].flag}
              </div>
            ))}
          </div>
        </div>
      )}

      {m.ko && (
        <div className="panel">
          <div className="panel-h">RESULTADOS DE LA RONDA</div>
          <div className="reslist">
            {koOthers.map((km, i) => (
              <div key={i} className="resrow">
                {T[km.a].flag} {T[km.a].name} <b>{km.ga}–{km.gb}</b>{km.pens ? ` (${km.pens.sh}-${km.pens.sa} p)` : ""} {T[km.b].name} {T[km.b].flag}
              </div>
            ))}
          </div>
        </div>
      )}

      <button className="big-cta" onClick={onNext}>CONTINUAR →</button>
    </div>
  );
}

function GroupsEnd({ myId, results, onContinue }) {
  const me = T[myId];
  const tb = tableOf(me.g, results);
  const myPos = tb.findIndex(r => r.id === myId) + 1;
  const q = qualify(results);
  const asThird = q.bestThirds.includes(myId);
  const through = myPos <= 2 || asThird;
  return (
    <div className="screen">
      <div className={"resultcard " + (through ? "win" : "loss")}>
        <div className="rc-tag">FIN DE LA FASE DE GRUPOS</div>
        <div className="rc-score">{me.flag} {myPos}º del Grupo {me.g}</div>
        <div className="rc-line">{through ? (myPos <= 2 ? "¡Clasificación directa a dieciseisavos!" : "¡Clasificado como uno de los 8 mejores terceros!") : "El sueño se queda en la fase de grupos."}</div>
      </div>
      <div className="panel">
        <div className="panel-h">CLASIFICACIÓN FINAL · GRUPO {me.g}</div>
        <MiniTable group={me.g} results={results} myId={myId} />
      </div>
      <button className="big-cta" onClick={onContinue}>{through ? "VAMOS A POR EL CUADRO →" : "VER CÓMO SIGUE EL MUNDIAL"}</button>
    </div>
  );
}

function KoHub({ ko, myId, onPlay }) {
  const myMatch = ko.matches.find(mm => mm.a === myId || mm.b === myId);
  const opp = myMatch ? T[myMatch.a === myId ? myMatch.b : myMatch.a] : null;
  return (
    <div className="screen">
      <div className="panel next">
        <div className="panel-h gold">{ROUND_NAMES[ko.round]} · ELIMINACIÓN DIRECTA</div>
        {opp && (
          <>
            <div className="versus">
              <div className="vteam">{T[myId].flag}<span>{T[myId].name}</span></div>
              <div className="vs">VS</div>
              <div className="vteam">{opp.flag}<span>{opp.name}</span></div>
            </div>
            <div className="oppnote">A vida o muerte: prórroga y penaltis si hace falta.</div>
          </>
        )}
      </div>
      <div className="panel">
        <div className="panel-h">EL CUADRO ({ko.matches.length} cruces)</div>
        <div className="reslist">
          {ko.matches.map((km, i) => (
            <div key={i} className={"resrow" + (km.a === myId || km.b === myId ? " hl" : "")}>
              {T[km.a].flag} {T[km.a].name} <b>vs</b> {T[km.b].name} {T[km.b].flag}
            </div>
          ))}
        </div>
      </div>
      <button className="big-cta" onClick={onPlay}>🎙 JUGAR {ROUND_NAMES[ko.round].toUpperCase()}</button>
    </div>
  );
}

function Eliminated({ myTeam, onSim }) {
  return (
    <div className="screen">
      <div className="resultcard loss center">
        <div className="rc-tag">ELIMINADOS</div>
        <div className="rc-score">{myTeam.flag}</div>
        <div className="rc-line">El Mundial sigue sin {myTeam.name}. Duele, pero el fútbol no para.</div>
      </div>
      <button className="big-cta" onClick={onSim}>SIMULAR EL RESTO DEL TORNEO 🏆</button>
    </div>
  );
}

function Champion({ champ, mine, ko, onRestart }) {
  const final = ko?.history?.[ko.history.length - 1]?.matches?.[0];
  return (
    <div className="screen">
      <div className="champcard">
        <div className="confetti">{"🎉🎊✨🎉✨🎊".split("").join(" ")}</div>
        <div className="trophy">🏆</div>
        <div className="champ-tag">{mine ? "¡¡CAMPEONES DEL MUNDO!!" : "CAMPEÓN DEL MUNDIAL 2026"}</div>
        <div className="champ-name">{champ.flag} {champ.name}</div>
        {final && <div className="champ-final">Final: {T[final.a].name} {final.ga}–{final.gb}{final.pens ? ` (${final.pens.sh}-${final.pens.sa} p)` : ""} {T[final.b].name}</div>}
        {mine && <div className="champ-line">19 de julio, MetLife Stadium. Tu nombre queda escrito en la historia.</div>}
      </div>
      <button className="big-cta" onClick={onRestart}>JUGAR OTRO MUNDIAL ↺</button>
    </div>
  );
}

// ---------- ESTILOS ----------
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wght@400;600;800&display=swap');
:root{
  --night:#0E1A38; --panel:#15244A; --line:#27396B; --chalk:#F2F4F8;
  --gold:#F2C14E; --grass:#3DBE6C; --ok:#3DBE6C; --bad:#E4572E; --dim:#8FA0C5;
}
*{box-sizing:border-box; -webkit-tap-highlight-color:transparent}
.app{min-height:100vh;background:
  radial-gradient(1100px 500px at 50% -150px, #1B2C5C 0%, var(--night) 60%);
  color:var(--chalk); font-family:'Archivo',system-ui,sans-serif; padding:0 14px 60px; max-width:760px; margin:0 auto;}
.top{display:flex;justify-content:space-between;align-items:center;padding:16px 2px;border-bottom:2px solid var(--line);}
.brand{display:flex;gap:10px;align-items:center}
.ball{font-size:26px}
.title{font-family:'Anton',Impact,sans-serif;font-size:22px;letter-spacing:2px;line-height:1}
.sub{font-size:10px;letter-spacing:2.5px;color:var(--gold);font-weight:600}
.myteam{font-size:13px;background:var(--panel);border:1px solid var(--line);padding:6px 10px;border-radius:8px}
.rtag{margin-left:6px;color:var(--gold);font-weight:800}
.screen{display:flex;flex-direction:column;gap:14px;padding-top:16px;animation:fade .35s ease}
@keyframes fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}

.hero{text-align:center;padding:10px 0 4px}
.hero-kick{font-size:10px;letter-spacing:3px;color:var(--gold);font-weight:700}
.hero h1{font-family:'Anton',Impact,sans-serif;font-size:clamp(44px,11vw,76px);line-height:.95;margin:10px 0;letter-spacing:1px}
.hero-sub{color:var(--dim);font-size:14px;max-width:430px;margin:0 auto}

.modecard{display:block;width:100%;text-align:left;background:var(--panel);border:1px solid var(--line);border-radius:16px;
  padding:20px;cursor:pointer;color:var(--chalk);font-family:inherit;transition:transform .1s}
.modecard:hover{transform:translateY(-2px)}
.modecard.gold{border-color:var(--gold);background:linear-gradient(180deg,#2A2410,#1E1A0C)}
.mc-icon{font-size:34px}
.mc-title{font-family:'Anton',Impact,sans-serif;font-size:22px;letter-spacing:2px;margin:8px 0 6px;color:var(--gold)}
.mc-desc{color:var(--dim);font-size:13px;line-height:1.5}

.groups-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px}
.gcard{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:10px;}
.gletter{font-family:'Anton',Impact,sans-serif;letter-spacing:2px;color:var(--gold);font-size:13px;margin-bottom:8px}
.teambtn{display:flex;align-items:center;gap:8px;width:100%;background:transparent;border:0;color:var(--chalk);
  padding:8px 6px;border-radius:8px;cursor:pointer;font-family:inherit;font-size:14px;text-align:left}
.teambtn:hover{background:#1C2F5E}
.tname{flex:1}
.trating{color:var(--dim);font-weight:700;font-size:12px}

.draftbar{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;position:sticky;top:8px;z-index:5;box-shadow:0 8px 24px #0008}
.db-budget{font-family:'Anton',Impact,sans-serif;font-size:30px;color:var(--gold);line-height:1}
.db-sub{font-size:10px;color:var(--dim);letter-spacing:1px}
.db-needs{display:flex;gap:6px;flex-wrap:wrap}
.need{font-size:11px;font-weight:700;border:1px solid var(--line);border-radius:99px;padding:5px 9px;color:var(--dim)}
.need.full{border-color:var(--ok);color:var(--ok)}
.tabs{justify-content:center}
.search{background:#101F44;border:1px solid var(--line);color:var(--chalk);border-radius:10px;padding:12px;font-family:inherit;font-size:14px;outline:none}
.search:focus{border-color:var(--gold)}
.pool{display:flex;flex-direction:column;gap:4px;max-height:340px;overflow:auto;border:1px solid var(--line);border-radius:12px;padding:6px;background:#0D1936}
.price{color:var(--grass);font-weight:800;font-size:12px;min-width:44px;text-align:right}

.panel{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:14px}
.panel-h{font-family:'Anton',Impact,sans-serif;letter-spacing:2px;font-size:14px;color:var(--gold);margin-bottom:10px}
.panel-h.small{font-size:11px;color:var(--dim);margin-top:14px}
.legend{font-size:11px;color:var(--dim);margin-top:8px}
.hint{font-size:12px;color:var(--dim);margin-top:8px}

.table{width:100%;border-collapse:collapse;font-size:13px}
.table th{color:var(--dim);font-weight:600;font-size:10px;letter-spacing:1px;padding:4px;text-align:center}
.table td{padding:7px 4px;text-align:center;border-top:1px solid var(--line)}
.table .left{text-align:left}
.table tr.me td{background:#1C2F5E}
.table tr.qual td:first-child{box-shadow:inset 3px 0 0 var(--ok)}
.table tr.third td:first-child{box-shadow:inset 3px 0 0 var(--gold)}

.next .versus{display:flex;align-items:center;justify-content:space-around;padding:10px 0}
.vteam{display:flex;flex-direction:column;align-items:center;gap:6px;font-size:34px}
.vteam span{font-size:14px;font-weight:700}
.vs{font-family:'Anton',Impact,sans-serif;font-size:22px;color:var(--gold)}
.oppnote{text-align:center;color:var(--dim);font-size:13px}

.tactrow{display:flex;align-items:center;gap:10px;margin-bottom:10px;flex-wrap:wrap}
.tlabel{font-size:12px;color:var(--dim);width:84px;letter-spacing:1px;text-transform:uppercase;font-weight:700}
.chips{display:flex;gap:6px;flex-wrap:wrap}
.chip{background:transparent;border:1px solid var(--line);color:var(--chalk);padding:7px 12px;border-radius:999px;
  font-family:inherit;font-size:13px;cursor:pointer;text-transform:capitalize}
.chip.on{background:var(--gold);color:#0E1A38;border-color:var(--gold);font-weight:800}

.xi{display:flex;flex-direction:column;gap:4px}
.xi.dim{opacity:.75}
.player{display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:8px;background:#101F44;font-size:13px}
.player.tap{cursor:pointer}
.player.tap:hover{background:#1C2F5E}
.player.selected{outline:2px solid var(--gold)}
.player.out{opacity:.4;text-decoration:line-through}
.player.bench{background:#0F2A26}
.pos{font-size:9px;font-weight:800;letter-spacing:1px;padding:3px 5px;border-radius:5px;min-width:34px;text-align:center}
.pos.POR{background:#6B4FA3}.pos.DEF{background:#2C6FB0}.pos.MED{background:#2E8B57}.pos.DEL{background:#B0452C}
.pname{flex:1}
.pr{color:var(--gold);font-weight:800;font-size:12px}
.energy{width:64px;height:6px;background:#0A1430;border-radius:99px;overflow:hidden}
.energy i{display:block;height:100%}

.big-cta{font-family:'Anton',Impact,sans-serif;letter-spacing:2px;font-size:18px;background:var(--gold);color:#0E1A38;
  border:0;border-radius:14px;padding:16px;cursor:pointer;box-shadow:0 6px 0 #B98E2D;transition:transform .08s}
.big-cta:active{transform:translateY(3px);box-shadow:0 3px 0 #B98E2D}
.big-cta:disabled{cursor:not-allowed;box-shadow:none}

.scoreboard{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;background:linear-gradient(180deg,#16264E,#101E44);
  border:1px solid var(--line);border-radius:16px;padding:18px 10px;text-align:center}
.scoreboard.flash{animation:goalflash 1s ease}
@keyframes goalflash{0%{background:var(--gold)}100%{background:#101E44}}
.sb-team{font-size:40px}
.sb-name{font-size:12px;font-weight:700;margin-top:4px}
.sb-score{font-family:'Anton',Impact,sans-serif;font-size:56px;letter-spacing:2px;line-height:1}
.sb-score span{color:var(--dim);font-size:36px;padding:0 4px}
.sb-min{font-family:'Anton',Impact,sans-serif;color:var(--gold);font-size:15px;letter-spacing:2px;margin-top:2px}

.momwrap{padding:0 4px}
.momlabels{display:flex;justify-content:space-between;font-size:10px;letter-spacing:2px;color:var(--dim);margin-bottom:4px;font-weight:700}
.mombar{height:8px;background:#3A2433;border-radius:99px;overflow:hidden;border:1px solid var(--line)}
.momfill{height:100%;background:linear-gradient(90deg,var(--grass),#7BD98F);transition:width .4s ease}

.controls{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.ctl{background:var(--panel);border:1px solid var(--line);color:var(--chalk);padding:12px 14px;border-radius:10px;
  font-family:'Anton',Impact,sans-serif;letter-spacing:1.5px;font-size:13px;cursor:pointer}
.ctl.main{flex:1;min-width:170px}
.ctl.gold{background:var(--gold);color:#0E1A38;border-color:var(--gold)}
.ctl.on{border-color:var(--gold);color:var(--gold)}
.speeds{display:flex;gap:6px}

.live-tactics{border-color:var(--gold)}
.subnote{font-size:12px;color:var(--dim);margin-bottom:8px}

.feed{display:flex;flex-direction:column;gap:6px;max-height:300px;overflow:auto;padding:2px}
.fev{display:flex;gap:10px;background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:9px 10px;font-size:13px}
.fev.goal{border-color:var(--gold);background:#243155;font-weight:700}
.fev.card{border-color:#5A4A2A}
.fev.info{color:var(--dim)}
.fmin{font-family:'Anton',Impact,sans-serif;color:var(--gold);min-width:30px;text-align:right}

.pens .penrow{display:flex;align-items:center;gap:6px;padding:4px 0;font-size:14px}
.pk{display:inline-flex;width:20px;height:20px;border-radius:50%;align-items:center;justify-content:center;font-size:11px}
.pk.ok{background:var(--ok);color:#06200F}
.pk.ko{background:var(--bad);color:#2A0B05}
.pensc{margin-left:auto;font-family:'Anton',Impact,sans-serif;font-size:18px;color:var(--gold)}

.resultcard{border-radius:16px;padding:22px;text-align:center;border:1px solid var(--line)}
.resultcard.win{background:linear-gradient(180deg,#173E2C,#102A1F);border-color:var(--ok)}
.resultcard.loss{background:linear-gradient(180deg,#3E1D17,#2A140F);border-color:var(--bad)}
.resultcard.draw{background:var(--panel)}
.rc-tag{font-family:'Anton',Impact,sans-serif;letter-spacing:3px;font-size:14px;color:var(--gold)}
.rc-score{font-family:'Anton',Impact,sans-serif;font-size:40px;margin:8px 0}
.rc-pens{color:var(--gold);font-weight:700}
.rc-line{color:var(--dim);font-size:13px;margin-top:6px}

.reslist{display:flex;flex-direction:column;gap:5px;font-size:13px}
.resrow{padding:7px 9px;background:#101F44;border-radius:8px}
.resrow.hl{outline:1px solid var(--gold)}
.rg{display:inline-block;font-weight:800;color:var(--gold);width:18px}

.champcard{background:linear-gradient(180deg,#3B2F12,#1E1A0C);border:2px solid var(--gold);border-radius:20px;
  padding:34px 20px;text-align:center}
.trophy{font-size:78px;animation:bounce 1.4s ease infinite}
@keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
.champ-tag{font-family:'Anton',Impact,sans-serif;letter-spacing:3px;color:var(--gold);font-size:18px;margin-top:6px}
.champ-name{font-family:'Anton',Impact,sans-serif;font-size:44px;margin:10px 0}
.champ-final{color:var(--dim);font-size:13px}
.champ-line{margin-top:10px;color:var(--gold);font-size:14px;font-weight:700}
.confetti{letter-spacing:8px;font-size:18px}
.center{display:flex;flex-direction:column;align-items:center}

.pitch{position:relative;width:100%;aspect-ratio:3/4;max-height:480px;margin:0 auto;border-radius:14px;
  background:linear-gradient(180deg,#1F7A44,#176235);border:2px solid #2C9457;overflow:hidden}
.pitch::before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(180deg,#1F7A44 0 28px,#1C7240 28px 56px);opacity:.6}
.pitch-lines{position:absolute;inset:0;pointer-events:none}
.pitch-lines .circle{position:absolute;left:50%;top:50%;width:30%;aspect-ratio:1;border:2px solid #ffffff55;border-radius:50%;transform:translate(-50%,-50%)}
.pitch-lines .halfline{position:absolute;left:6%;right:6%;top:50%;height:2px;background:#ffffff55}
.pitch-lines .box{position:absolute;left:28%;right:28%;height:13%;border:2px solid #ffffff55}
.pitch-lines .box.top{top:0;border-top:0}
.pitch-lines .box.bot{bottom:0;border-bottom:0}
.dot{position:absolute;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:2px;
  background:none;border:0;cursor:pointer;font-family:inherit;width:58px}
.dot-r{width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;
  font-weight:800;font-size:12px;color:#fff;border:2px solid #ffffffcc;box-shadow:0 2px 6px #0006}
.dot.POR .dot-r{background:#6B4FA3}.dot.DEF .dot-r{background:#2C6FB0}.dot.MED .dot-r{background:#2E8B57}.dot.DEL .dot-r{background:#B0452C}
.dot-n{font-size:10px;font-weight:700;color:#fff;text-shadow:0 1px 3px #000;white-space:nowrap;max-width:64px;overflow:hidden;text-overflow:ellipsis}
.dot-e{width:30px;height:4px;background:#0006;border-radius:99px;overflow:hidden}
.dot-e i{display:block;height:100%}
.dot.sel .dot-r{outline:3px solid var(--gold);outline-offset:1px}
.dot.off{opacity:.4}
.warnbox{background:#3E2A12;border:1px solid var(--gold);color:var(--gold);border-radius:10px;padding:10px 12px;font-size:13px}
.susp{color:var(--bad);font-weight:700;font-size:11px}
.miniclear{float:right;background:transparent;border:1px solid var(--line);color:var(--dim);border-radius:99px;
  padding:3px 10px;font-family:inherit;font-size:11px;cursor:pointer;font-weight:700}
.miniclear:hover{border-color:var(--gold);color:var(--gold)}
.player.dim{opacity:.35}

@media (prefers-reduced-motion: reduce){ *{animation:none !important; transition:none !important} }
`;
