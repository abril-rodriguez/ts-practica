let rna: string = '';

export function toRna(adn : string) : string {
   let rna: string = '';
  for (let i = 0; i < adn.length; i++){
    if(adn[i] === 'C'){
      rna = rna + 'G';
    } else if(adn[i] === 'G'){
      rna = rna + 'C';
    } else if(adn[i] === 'T'){
      rna = rna + 'A';
    } else if(adn[i] === 'A'){
      rna = rna + 'U';
    } else {
      throw new Error('Invalid input DNA.');
    }
  }
  return rna;
}
