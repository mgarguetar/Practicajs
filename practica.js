const url = 'https://rickandmortyapi.com/api/character';
        
        // Mostrar mensaje de carga
        const loadingElement = document.getElementById('loading');
        
        fetch(url)
            .then(response => response.json())
            .then(data => {
                const characters = data.results;
                const charactersContainer = document.getElementById('characters');
                
                // Ocultar mensaje de carga
                loadingElement.style.display = 'none';
                
                characters.forEach(character => {
                    // Crear contenedor para cada personaje
                    const characterContainer = document.createElement('div');
                    characterContainer.className = 'characters-container';
                    
                    // Crear elemento de imagen
                    const imgElement = document.createElement('img');
                    imgElement.src = character.image;
                    imgElement.alt = character.name;
                    
                    // Crear elemento de nombre
                    const nameElement = document.createElement('h2');
                    nameElement.textContent = character.name;
                    
                    // Crear información adicional
                    const infoElement = document.createElement('div');
                    infoElement.className = 'character-info';
                    infoElement.innerHTML = `
                        <p><strong>Estado:</strong> ${character.status}</p>
                        <p><strong>Especie:</strong> ${character.species}</p>
                        <p><strong>Género:</strong> ${character.gender}</p>
                        <p><strong>Origen:</strong> ${character.origin.name}</p>
                    `;
                    
                    // Agregar elementos al contenedor
                    characterContainer.appendChild(nameElement);
                    characterContainer.appendChild(imgElement);
                    characterContainer.appendChild(infoElement);
                    
                    // Agregar contenedor al contenedor principal
                    charactersContainer.appendChild(characterContainer);
                });
            })
            .catch(error => {
                console.error('Error al cargar los personajes:', error);
                loadingElement.textContent = 'Error al cargar los personajes. Intenta de nuevo más tarde.';
            });