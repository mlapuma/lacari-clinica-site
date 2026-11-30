(function () {
'use strict';
const content = {
  implante: {title:'Implante e dentes ausentes',summary:'A reposição de dentes exige avaliação de gengiva, osso, saúde geral e alternativas disponíveis.',questions:['Quais exames podem ser necessários?','Quais opções existem além do implante?','Quais etapas e cuidados de manutenção estão previstos?'],links:[['implante-dentario-itaquera.html','Implantes em Itaquera'],['blog/quanto-custa-implante-dentario-itaquera.html','O que influencia o custo?']]},
  clareamento: {title:'Clareamento dental',summary:'A possibilidade de clarear dentes depende da condição do esmalte, gengivas, restaurações e sensibilidade.',questions:['Qual abordagem pode ser adequada ao meu caso?','Como cuidar da sensibilidade?','O clareamento altera a cor das restaurações?'],links:[['clareamento-dental-itaquera.html','Clareamento em Itaquera'],['blog/clareamento-dental-doi.html','Sensibilidade no clareamento']]},
  ortodontia: {title:'Aparelho ortodôntico',summary:'O plano ortodôntico depende de avaliação da mordida, alinhamento e saúde bucal.',questions:['Quais tipos de aparelho podem ser considerados?','Como funciona o acompanhamento?','Que cuidados de higiene são recomendados?'],links:[['aparelho-ortodontico-itaquera.html','Ortodontia em Itaquera'],['blog/qual-melhor-aparelho-ortodontico.html','Tipos de aparelho']]},
  prevencao: {title:'Limpeza e prevenção',summary:'A frequência das consultas e o tipo de cuidado dependem do risco individual e das condições gengivais.',questions:['Como está a minha saúde gengival?','Qual intervalo de retorno faz sentido?','Como melhorar minha higiene diária?'],links:[['limpeza-dental-itaquera.html','Limpeza dental em Itaquera'],['blog/limpeza-dental-com-que-frequencia.html','Periodicidade da limpeza']]}
};
const target = document.getElementById('orientacao');
if (!target) return;
document.querySelectorAll('input[name="assunto"]').forEach(input => input.addEventListener('change', () => {
 const item=content[input.value];if(!item)return;
 target.replaceChildren();
 const title=document.createElement('h3');title.textContent=item.title;target.appendChild(title);
 const p=document.createElement('p');p.textContent=item.summary;target.appendChild(p);
 const h=document.createElement('h4');h.textContent='Perguntas úteis para a consulta';target.appendChild(h);
 const ul=document.createElement('ul');item.questions.forEach(q=>{const li=document.createElement('li');li.textContent=q;ul.appendChild(li)});target.appendChild(ul);
 item.links.forEach(([href,label])=>{const p=document.createElement('p');const a=document.createElement('a');a.href=href;a.textContent=label;p.appendChild(a);target.appendChild(p)});
}));
})();