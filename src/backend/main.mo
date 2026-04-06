import Text "mo:core/Text";
import List "mo:core/List";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";

actor {
  type ContactLead = {
    name : Text;
    email : Text;
    phone : Text;
    message : Text;
  };

  type CourseInterest = {
    name : Text;
    email : Text;
    courseName : Text;
    message : Text;
  };

  type Course = {
    id : Nat;
    title : Text;
    description : Text;
  };

  let contacts = List.empty<ContactLead>();
  let interests = List.empty<CourseInterest>();

  let courseMap = Map.empty<Nat, Course>();
  var nextCourseId = 1;

  public shared ({ caller }) func submitContactLead(name : Text, email : Text, phone : Text, message : Text) : async () {
    let lead : ContactLead = {
      name;
      email;
      phone;
      message;
    };
    contacts.add(lead);
  };

  public shared ({ caller }) func submitCourseInterest(name : Text, email : Text, courseName : Text, message : Text) : async () {
    let interest : CourseInterest = {
      name;
      email;
      courseName;
      message;
    };
    interests.add(interest);
  };

  public shared ({ caller }) func addCourse(title : Text, description : Text) : async Nat {
    let courseId = nextCourseId;
    let course : Course = {
      id = courseId;
      title;
      description;
    };
    courseMap.add(courseId, course);
    nextCourseId += 1;
    courseId;
  };

  public query ({ caller }) func getAllContactLeads() : async [ContactLead] {
    contacts.toArray();
  };

  public query ({ caller }) func getAllCourseInterests() : async [CourseInterest] {
    interests.toArray();
  };

  public query ({ caller }) func getAllCourses() : async [Course] {
    courseMap.values().toArray();
  };

  public query ({ caller }) func getCourse(courseId : Nat) : async ?Course {
    courseMap.get(courseId);
  };
};
