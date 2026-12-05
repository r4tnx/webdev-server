import model from "./model";

export default function EnrollmentsDao() {
  function findAllEnrollments() {
    return model.find();
  }
  function findEnrollmentsForUser(userId) {
    return model.find({ user: userId });
  }
  async function findCoursesForUser(userId) {
    const enrollments = await model.find({ user: userId }).populate("course");
    return enrollments
      .map((enrollment) => enrollment.course)
      .filter((course) => course);
  }
  async function findUsersForCourse(courseId) {
    const enrollments = await model.find({ course: courseId }).populate("user");
    return enrollments
      .map((enrollment) => enrollment.user)
      .filter((user) => user);
  }
  function enrollUserInCourse(userId, courseId) {
    return model.updateOne(
      { _id: `${userId}-${courseId}` },
      { $set: { user: userId, course: courseId } },
      { upsert: true },
    );
  }
  function unenrollUserFromCourse(user, course) {
    return model.deleteOne({ user, course });
  }
  function unenrollAllUsersFromCourse(courseId) {
    return model.deleteMany({ course: courseId });
  }
  return {
    findAllEnrollments,
    findEnrollmentsForUser,
    findCoursesForUser,
    findUsersForCourse,
    enrollUserInCourse,
    unenrollUserFromCourse,
    unenrollAllUsersFromCourse,
  };
}
