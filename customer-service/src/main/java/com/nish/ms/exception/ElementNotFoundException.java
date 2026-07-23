package com.nish.ms.exception;

public class ElementNotFoundException extends RuntimeException {

    private String message;

    public ElementNotFoundException() {
        super();
    }

    public ElementNotFoundException(String message) {
        super(message);
        this.message = message;
    }

    @Override
    public String getMessage() {
        return this.message != null ? this.message : super.getMessage();
    }
}
