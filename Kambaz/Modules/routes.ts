import ModulesDao from "./dao";

export default function ModuleRoutes(app) {
  const dao = ModulesDao();

  const findModulesForCourse = async (req, res) => {
    res.json(await dao.findModulesForCourse(req.params.courseId));
  };
  const createModuleForCourse = async (req, res) => {
    const { courseId } = req.params;
    const newModule = await dao.createModule({ ...req.body, course: courseId });
    res.json(newModule);
  };
  const deleteModule = async (req, res) => {
    await dao.deleteModule(req.params.moduleId);
    res.sendStatus(200);
  };
  const updateModule = async (req, res) => {
    const { moduleId } = req.params;
    await dao.updateModule(moduleId, req.body);
    res.json(await dao.findModuleById(moduleId));
  };

  app.get("/api/courses/:courseId/modules", findModulesForCourse);
  app.post("/api/courses/:courseId/modules", createModuleForCourse);
  app.delete("/api/modules/:moduleId", deleteModule);
  app.put("/api/modules/:moduleId", updateModule);
}
