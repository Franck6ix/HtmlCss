   document.addEventListener("DOMContentLoaded", function () {
            const elements = document.querySelectorAll('[includ-html]');
            elements.forEach(function (el) {
                const file = el.getAttribute('includ-html');
                fetch(file)
                    .then(response => {
                        if (!response.ok) {
                            throw new Error('Erreur de chargement du fichier');
                        }
                        return response.text();
                    })
                    .then(data => {
                        el.innerHTML = data;
                    })
                    .catch(error => {
                        el.innerHTML = 'Erreur lors de l\'inclusion du fichier.';
                        console.error(error);
                    });
            });
        });