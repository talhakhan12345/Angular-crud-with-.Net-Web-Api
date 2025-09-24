import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Emp } from '../../Services/emp';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-employee',
  imports: [ReactiveFormsModule,FormsModule,CommonModule],
  templateUrl: './employee.html',
  styleUrl: './employee.css'
})
export class Employee implements OnInit {
  userform! : FormGroup;
  Studentdata:any; // FETCH KA DATA GET KRNAY KAY LIYE BANAYA HAI YAI VARIABLE
  updateId: number | null = null;
  modalTitle = 'Add New Employee';
  buttonText = 'Submit';


// INSERT WORK START  // 
constructor(
  private Fb: FormBuilder,
  private emp : Emp
)
{}

ngOnInit(): void {

  this.userform = this.Fb.group({
      emp_name: ['', Validators.required],
      emp_email:['',[Validators.required, Validators.email]],
      emp_pwd:['',[Validators.required, Validators.minLength(6)]],
      emp_salary:['',Validators.required],
      emp_age:['',[Validators.required, Validators.min(18)]]
    });

    this.getusers();
}

// Jab Add karnay kay liye modal khulayga tu uskay liye logic lagai hai  //
openAddModal() {
  this.userform.reset();
  this.updateId = null;
  this.modalTitle = 'Add New Employee';
  this.buttonText = 'Submit';
}



onsubmit() {
  if (this.userform.invalid) {
    alert("Please fill the form correctly");
    return;
  }

  if (this.updateId == null) {
    // INSERT
    this.emp.addUser(this.userform.value).subscribe({
      next: () => {
        Swal.fire("User Inserted Successfully");
        this.userform.reset();
        this.getusers();
      }
    });
  } else {
    // UPDATE
    this.emp.UpdateEmployee(this.updateId, this.userform.value).subscribe({
      next: () => {
        Swal.fire("User Updated Successfully");
        this.userform.reset();
        this.updateId = null;
        this.getusers();
      }
    });
  }
}
// INSERT WORK END  //



// FETCH WORK START //
getusers(){
this.emp.Getdata().subscribe(res=>{
  this.Studentdata = res;
})
}
// FETCH WORK END //


// DELETE WORK START //
Delete(id:number){
  const check = confirm("Are you sure you want to delete this Id No: " + id);
  if(check){
    this.emp.deleteEmployee(id).subscribe({
      next:()=>{
        Swal.fire({
  position: "top-end",
  icon: "success",
  title: "Deleted Successfully",
  showConfirmButton: false,
  timer: 1500
});
    this.getusers();
      }
    });
  }
}
// DELETE WORK END //


// UPDATE WORK //

// Jab update karnay kay liye modal khulega yai uskay liye logic lagai hai 
openEditModal(user:any) {
  this.updateId = user.emp_id;
  this.userform.patchValue({
    emp_name: user.emp_name,
    emp_email: user.emp_email,
    emp_pwd: user.emp_pwd,
    emp_salary: user.emp_salary,
    emp_age: user.emp_age
  });
  this.modalTitle = 'Edit Employee';
  this.buttonText = 'Update';
}
// UPDATE WORK END //


  }


