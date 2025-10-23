export async function loadProject () {
    const res = await fetch("./data/projects.json");
    const projects = await res.json();

    const projectContainer = document.getElementById("projects");
    const projectGrid = document.createElement("div");
    projectGrid.classList.add("project-grid");

    projectGrid.innerHTML = projects.map(
        (p) => `
        <div class="project" style="display: flex; flex-direction: column; justify-content: space-between;">
            <img src="${p.image}" alt="Screenshot of ${p.name}" />
            <h3>${p.name}</h3>
            <p>
                ${p.description}
            </p>
            <a href="${p.url}" target="_blank" style="align-self: flex-end"><button class="btn">View Project</button></a>
          </div>
          `
        ).join("");
        
        projectContainer.appendChild(projectGrid);
}

export default loadProject;