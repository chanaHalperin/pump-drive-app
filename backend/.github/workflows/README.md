# How to Run Tests and Linting Locally

This guide explains what you need to install and how to run tests and code style checks on your local machine.

---

## 1. Install Python

Make sure you have **Python 3.10 or higher** installed on your computer.

You can check by running:

```bash
python --version
```

---

## 2. Install Dependencies

Install all required Python packages by running:

```bash
pip install -r requirements.txt
```

This will install all libraries needed to run the project, including testing and linting tools such as `pytest` and `flake8`.

---

## 3. Run Tests

To run automated tests, use:

```bash
pytest
```

This will run all test files (those starting with `test_` or ending with `_test.py`).

The results will show if tests passed or failed.

---

## 4. Run Code Style Checks (Linting)

### Step 1: Install flake8 (if not installed yet)

```bash
pip install flake8
```

Or if it is included in your `requirements.txt`, you can run:

```bash
pip install -r requirements.txt
```

### Step 2: Run flake8

Run the following command in your project directory:

```bash
flake8 .
```

This scans all Python files in the current directory and subdirectories.

It reports any style issues or errors with file names, line numbers, and descriptions.

If there are no issues, the command will finish silently.

---

## Summary

1. Install Python 3.10+  
2. Run `pip install -r requirements.txt`  
3. Run `pytest` to execute tests  
4. Run `flake8 .` to check code style


Note: These same tests and lint checks also run automatically on every push via GitHub Actions.
