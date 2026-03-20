import projects from '../utils/constants/projects';

describe('Project Data Structure', () => {
  it('should have a list of projects', () => {
    expect(Array.isArray(projects)).toBe(true);
    expect(projects.length).toBeGreaterThan(0);
  });

  it('should have required fields for each project', () => {
    projects.forEach(project => {
      expect(project).toHaveProperty('id');
      expect(project).toHaveProperty('title');
      expect(project).toHaveProperty('category');
      expect(project).toHaveProperty('year');
      expect(project).toHaveProperty('video');
      expect(project).toHaveProperty('description'); // This will fail
    });
  });
});
