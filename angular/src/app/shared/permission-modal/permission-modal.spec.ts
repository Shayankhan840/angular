import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PermissionModal } from './permission-modal';

describe('PermissionModal', () => {
  let component: PermissionModal;
  let fixture: ComponentFixture<PermissionModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PermissionModal],
    }).compileComponents();

    fixture = TestBed.createComponent(PermissionModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
