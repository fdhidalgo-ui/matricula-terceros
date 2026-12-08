/* MÓDULO 03 - VALIDACIONES EN CLIENTE (el servidor debe repetirlas) */
function validateForm(form){let ok=true;for(const control of form.querySelectorAll('input,select')){if(control.disabled||control.type==='reset'||control.type==='submit')continue;control.classList.remove('invalid');if(!control.checkValidity()){control.classList.add('invalid');ok=false}}
const cedula=form.elements.cedula;if(cedula.value.trim()&&!/^[\dA-Za-z -]{5,25}$/.test(cedula.value.trim())){cedula.classList.add('invalid');ok=false}
const fecha=form.elements.fechaNacimiento;if(fecha.value&&fecha.value>new Date().toLocaleDateString('en-CA')){fecha.classList.add('invalid');ok=false}
const file=form.elements.fotoPoliza.files[0];if(file){const ext=file.name.split('.').pop().toLowerCase();if(file.size>window.MATRICULA_CONFIG.maxFileBytes||file.size===0||!window.MATRICULA_CONFIG.allowedExtensions.includes(ext)){form.elements.fotoPoliza.classList.add('invalid');ok=false}}
return ok}
