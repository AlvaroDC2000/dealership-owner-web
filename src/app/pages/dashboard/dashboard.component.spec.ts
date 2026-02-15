import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardComponent } from './dashboard.component';

/**
 * Unit test suite for {@link DashboardComponent}.
 *
 * This suite verifies that the standalone dashboard component
 * can be properly instantiated within Angular's testing environment.
 * It ensures that the component configuration and template compile
 * without errors.
 */
describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;

  /**
   * Configures the testing module and compiles the component
   * before each test execution.
   *
   * The component is imported directly because it is implemented
   * as a standalone Angular component.
   */
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  /**
   * Verifies that the component instance is successfully created.
   *
   * This acts as a basic sanity check ensuring that the component
   * initializes correctly within the Angular testing framework.
   */
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
