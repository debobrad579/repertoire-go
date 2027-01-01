package middleware

import (
	"fmt"
	"net/http"

	"github.com/debobrad579/chessgo/internal/httperr"
)

func RecoverPanics(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		defer func() {
			if recovered := recover(); recovered != nil {
				httperr.Write(r.Context(), w, http.StatusInternalServerError, fmt.Errorf("unhandled panic: %v", recovered))
			}
		}()

		next.ServeHTTP(w, r)
	})
}
