# Practice Form Test Plan

## Application Overview

Test plan for the DemoQA Automation Practice Form (Student Registration Form) at https://demoqa.com/automation-practice-form. Covers successful submission with the provided student profile data and one negative case where invalid mobile blocks submission. State and City use any valid pair from the dependent dropdowns (NCR, Uttar Pradesh, Haryana, or Rajasthan).

## Test Data (valid profile)

| Field | Value |
| --- | --- |
| First name | Tamer |
| Last name | Aghbar |
| Email | tamer@email.com |
| Gender | Male |
| Mobile | 0595100200 (10 digits) |
| Date of birth | 5 June 2000 (picker: June 2000, day 5) |
| Hobbies | Sports, Music |
| Current address | 123 main st, anytown, apt 3b, IL 62701 |
| State | Any option from list (NCR, Uttar Pradesh, Haryana, Rajasthan) |
| City | Any city enabled for the selected state |

**Negative case override:** Mobile `12345` (not 10 digits); all other fields use the profile above.

## Test Scenarios

### 1. Practice Form

**Seed:** `tests/seed.spec.ts`

#### 1.1. Submit complete student registration form successfully

**File:** `tests/practice-form/submit-complete-form.spec.ts`

**Steps:**
  1. Navigate to https://demoqa.com/automation-practice-form and confirm headings "Practice Form" and "Student Registration Form" are visible
    - expect: Practice form page loads with the registration form visible
  2. Enter "Tamer" in First Name and "Aghbar" in Last Name
    - expect: First Name shows Tamer
    - expect: Last Name shows Aghbar
  3. Enter "tamer@email.com" in Email
    - expect: Email field shows tamer@email.com
  4. Select the Male gender radio button
    - expect: Male radio is selected
  5. Enter "0595100200" in Mobile Number
    - expect: Mobile field shows 0595100200
  6. Set Date of Birth to 5 June 2000 using the date picker (month June, year 2000, day 5)
    - expect: Date of Birth displays 05 Jun 2000 or equivalent
  7. Check Sports and Music under Hobbies
    - expect: Sports and Music checkboxes are checked
  8. Enter "123 main st, anytown, apt 3b, IL 62701" in Current Address
    - expect: Address field contains the full address text
  9. Open State dropdown, select any state (e.g. NCR), then open City dropdown and select any city offered for that state (e.g. Delhi for NCR)
    - expect: State shows the chosen state
    - expect: City shows the chosen city
  10. Click Submit
    - expect: Modal titled "Thanks for submitting the form" appears
    - expect: No validation errors remain on the form

#### 1.2. Verify confirmation modal shows all submitted field values

**File:** `tests/practice-form/verify-confirmation-summary.spec.ts`

**Steps:**
  1. From a fresh page, fill the form with test data: Tamer, Aghbar, tamer@email.com, Male, 0595100200, DOB 5 June 2000, Hobbies Sports and Music, address "123 main st, anytown, apt 3b, IL 62701", and any valid State/City pair from the dropdowns; record the chosen State and City
    - expect: All fields are populated with the specified data
  2. Click Submit
    - expect: Confirmation modal "Thanks for submitting the form" is visible
  3. Verify summary table row Student Name is "Tamer Aghbar"
    - expect: Student Name shows Tamer Aghbar
  4. Verify Student Email is "tamer@email.com"
    - expect: Student Email shows tamer@email.com
  5. Verify Gender is "Male"
    - expect: Gender shows Male
  6. Verify Mobile is "0595100200"
    - expect: Mobile shows 0595100200
  7. Verify Date of Birth is "05 June,2000"
    - expect: Date of Birth shows 05 June,2000
  8. Verify Hobbies is "Sports, Music"
    - expect: Hobbies shows Sports, Music
  9. Verify Address is "123 main st, anytown, apt 3b, IL 62701"
    - expect: Address row matches the entered address
  10. Verify State and City row matches "{selectedState} {selectedCity}" (e.g. NCR Delhi)
    - expect: State and City row reflects the state and city selected during fill

#### 1.3. Reject submission when mobile number is not 10 digits

**File:** `tests/practice-form/invalid-mobile-rejected.spec.ts`

**Steps:**
  1. From a fresh page, fill First Name Tamer, Last Name Aghbar, Email tamer@email.com, Gender Male, and enter "12345" in Mobile (invalid — fewer than 10 digits)
    - expect: Personal fields filled except mobile fails the 10-digit requirement
  2. Complete Date of Birth 5 June 2000, Hobbies Sports and Music, address "123 main st, anytown, apt 3b, IL 62701", and any valid State/City pair
    - expect: Remaining fields are populated
  3. Click Submit
    - expect: "Thanks for submitting the form" modal does NOT appear
    - expect: User remains on the practice form
    - expect: Entered data is preserved and submission is blocked due to invalid mobile
